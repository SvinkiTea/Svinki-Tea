// Server-side source of truth for the checkout. Keep this in sync with the product list in index.html.
const CATALOG = {
    1: { title: 'Монетка Шу Пуэра с зелёным мандарином', price: 30, unit: 'шт', stock: 15 },
    2: { title: 'Да Хун Пао', price: 520, unit: '50 г', stock: 5 },
    3: { title: 'Те Гуань Инь', price: 390, unit: '50 г', stock: 8 },
    4: { title: 'Синьян Маоцзянь', price: 480, unit: '50 г', stock: 4 },
    5: { title: 'Стеклянная гайвань «Сан Цай»', price: 700, unit: 'шт', stock: 5 },
    6: { title: 'Пиала глиняная', price: 350, unit: 'шт', stock: 6 },
    7: { title: 'Гайвань из фарфора «Бараний жир»', price: 800, unit: 'шт', stock: 5 },
    8: { title: 'Чахай «Квадрат»', price: 650, unit: 'шт', stock: 5 },
    9: { title: 'Чахай «Молоточковая фактура»', price: 750, unit: 'шт', stock: 5 },
    10: { title: 'Шу Пуэр «Сяо Фа То»', price: 650, unit: 'шт', stock: 5 },
    11: { title: 'Шэн Пуэр «Сягуань Цзя Цзи»', price: 650, unit: 'шт', stock: 5 },
    12: { title: 'Шило для пуэра', price: 180, unit: 'шт', stock: 5 },
    13: { title: 'Чайный сет «Пение птиц и аромат цветов»', price: 3600, unit: 'шт', stock: 1 },
    14: { title: 'Улун «Габа Да Хун Пао»', price: 850, unit: 'шт', stock: 4 },
    15: { title: 'Пробник Улун «Габа Да Хун Пао»', price: 100, unit: '11 г', stock: 36 },
    16: { title: 'Чайный сет из нефритового фарфора «Си Ши»', price: 1550, unit: 'шт', stock: 2 },
    17: { title: 'Дорожный чайный набор «Дракон Процветания»', price: 1650, unit: 'шт', stock: 2 },
    18: { title: 'Дорожный чайный набор из белого фарфора «Магнолия»', price: 1350, unit: 'шт', stock: 3 },
    19: { title: 'Гайвань из грубой керамики «Очарование гор и вод»', price: 750, unit: 'шт', stock: 2 },
    20: { title: 'Гайвань из грубой керамики «Горы и воды»', price: 750, unit: 'шт', stock: 1 },
    21: { title: 'Чайный сет «Взмывающий дракон»', price: 1430, unit: 'шт', stock: 2 },
    22: { title: 'Кофейный Улун «Coffee Oolong»', price: 140, unit: '10 г', stock: 10 },
    23: { title: 'Жасминовый зелёный чай «Моли Хуа Ча»', price: 755, unit: 'коробка (6 порций)', orderUnitPlural: 'коробки (по 6 порций)', stock: 2 }
};

function cleanText(value, maxLength) {
    return String(value || '')
        .replace(/[\r\n]+/g, ' ')
        .trim()
        .slice(0, maxLength);
}

function getOrderUnit(item) {
    return item.quantity > 1 && item.orderUnitPlural ? item.orderUnitPlural : item.unit;
}

function createOrderItems(cart) {
    if (!Array.isArray(cart) || cart.length === 0 || cart.length > 25) return null;

    const usedIds = new Set();
    const orderItems = [];

    for (const requestedItem of cart) {
        const id = Number(requestedItem?.id);
        const quantity = Number(requestedItem?.quantity);
        const product = CATALOG[id];

        if (!product || usedIds.has(id) || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) {
            return null;
        }

        usedIds.add(id);
        orderItems.push({ ...product, quantity });
    }

    return orderItems;
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const name = cleanText(req.body?.name, 80);
    const phone = cleanText(req.body?.phone, 40);
    const address = cleanText(req.body?.address, 240);
    const orderItems = createOrderItems(req.body?.cart);

    if (!name || !phone || !address || !orderItems) {
        return res.status(400).json({ error: 'Invalid order data' });
    }

    const BOT_TOKEN = process.env.BOT_TOKEN;
    const CHAT_ID = process.env.CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
        console.error('BOT_TOKEN or CHAT_ID is not configured');
        return res.status(500).json({ error: 'Order service is not configured' });
    }

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let message = `🛒 Новый заказ (Svinki Tea):\n\n`;
    message += `👤 Имя: ${name}\n`;
    message += `📞 Телефон: ${phone}\n`;
    message += `📍 Адрес: ${address}\n\n`;
    message += '📦 Товары:\n';

    orderItems.forEach(item => {
        message += `- ${item.title} (${item.quantity} ${getOrderUnit(item)}) — ${item.price * item.quantity} ₽\n`;
    });

    message += `\n💰 Итого: ${total} ₽`;

    try {
        const telegramResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message
            })
        });

        if (!telegramResponse.ok) {
            throw new Error('Failed to send message to Telegram');
        }

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
