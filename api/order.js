// Server-side source of truth for the checkout. Keep this in sync with the product list in index.html.
const CATALOG = {
    5: { title: 'Стеклянная гайвань «Сан Цай»', price: 700, unit: 'шт', stock: 5 },
    7: { title: 'Гайвань из фарфора «Бараний жир»', price: 800, unit: 'шт', stock: 5 },
    8: { title: 'Чахай «Квадрат»', price: 650, unit: 'шт', stock: 5 },
    9: { title: 'Чахай «Молоточковая фактура»', price: 750, unit: 'шт', stock: 5 },
    11: { title: 'Шэн Пуэр «Сягуань Цзя Цзи»', price: 650, unit: 'шт', stock: 5 },
    12: { title: 'Шило для пуэра', price: 180, unit: 'шт', stock: 5 },
    13: { title: 'Чайный сет «Пение птиц и аромат цветов»', price: 3600, unit: 'шт', stock: 1 },
    14: {
        title: 'Улун «Габа Да Хун Пао»',
        variants: [
            { label: 'Пробник (11 г)', price: 100, stock: 9 },
            { label: 'Плитка', price: 850, stock: 4 }
        ]
    },
    16: { title: 'Чайный сет из нефритового фарфора «Си Ши»', price: 1550, unit: 'шт', stock: 2 },
    17: { title: 'Дорожный чайный набор «Дракон Процветания»', price: 1650, unit: 'шт', stock: 2 },
    18: { title: 'Дорожный чайный набор из белого фарфора «Магнолия»', price: 1350, unit: 'шт', stock: 3 },
    19: { title: 'Гайвань из грубой керамики «Очарование гор и вод»', price: 750, unit: 'шт', stock: 2 },
    20: { title: 'Гайвань из грубой керамики «Горы и воды»', price: 750, unit: 'шт', stock: 1 },
    21: { title: 'Чайный сет «Взмывающий дракон»', price: 1430, unit: 'шт', stock: 2 },
    22: { title: 'Кофейный Улун «Coffee Oolong»', price: 140, unit: '10 г', stock: 10 },
    23: { title: 'Жасминовый зелёный чай «Моли Хуа Ча»', price: 755, unit: 'коробка (6 порций)', orderUnitPlural: 'коробки (по 6 порций)', stock: 2 },
    24: {
        title: 'Юньнаньский белый чай Я Бао «Почки Древних Деревьев»',
        variants: [
            { label: '15 г', price: 100, stock: 10 },
            { label: '25 г', price: 160, stock: 6 },
            { label: '50 г', price: 310, stock: 2 },
            { label: '100 г', price: 600, stock: 1 }
        ]
    },
    25: {
        title: 'Белый чай Бай Хао Инь Чжэнь «Серебряные Иглы»',
        variants: [
            { label: '15 г', price: 110, stock: 10 },
            { label: '25 г', price: 170, stock: 6 },
            { label: '50 г', price: 330, stock: 2 },
            { label: '100 г', price: 650, stock: 1 }
        ]
    },
    26: {
        title: 'Юньнаньский белый чай Юэ Гуан Бхай «Лунный Свет»',
        variants: [
            { label: '15 г', price: 80, stock: 10 },
            { label: '25 г', price: 130, stock: 6 },
            { label: '50 г', price: 240, stock: 2 },
            { label: '100 г', price: 470, stock: 1 }
        ]
    },
    27: {
        title: 'Тайваньская Габа Улун «Chengse Jiaye»',
        variants: [
            { label: '15 г', price: 190, stock: 5 },
            { label: '25 г', price: 300, stock: 3 }
        ]
    },
    28: {
        title: 'Тайваньская Габа Улун «Wulong Jiaye»',
        variants: [
            { label: '15 г', price: 190, stock: 10 },
            { label: '25 г', price: 300, stock: 6 }
        ]
    },
    29: {
        title: 'Тайваньская Габа Улун «Red Jiaye»',
        variants: [
            { label: '15 г', price: 190, stock: 5 },
            { label: '25 г', price: 300, stock: 3 }
        ]
    },
    30: { title: 'Шу Пуэр «Сяо Фа То»', price: 650, unit: 'шт', stock: 5 },
    31: { title: 'Шэн Пуэр «Сягуань Тэ Цзи Точа»', price: 600, unit: 'шт', stock: 5 },
    32: { title: 'Шу Пуэр Dayi «V93»', price: 500, unit: 'шт', stock: 5 },
    33: { title: 'Шу Пуэр Dayi 7572', price: 1450, unit: 'шт', stock: 2 },
    34: { title: 'Шу Пуэр «Лао Тунчжи 908»', price: 70, unit: 'шт (8 г)', stock: 30 },
    35: { title: 'Шэн Пуэр «Лао Тунчжи 918»', price: 70, unit: 'шт (8 г)', stock: 30 },
    36: { title: 'Смола пуэра «Ассорти Ча Гао»', price: 150, unit: 'набор', orderUnitPlural: 'набора', stock: 9 },
    37: {
        title: 'Габа Улун «Вулканический Золотой»',
        variants: [
            { label: '15 г', price: 180, stock: 6 },
            { label: '25 г', price: 290, stock: 6 }
        ]
    },
    38: {
        title: 'Улун «Да Хун Пао» (Большой красный халат)',
        variants: [
            { label: '15 г', price: 165, stock: 5 },
            { label: '25 г', price: 275, stock: 3 },
            { label: '50 г', price: 450, stock: 1 }
        ]
    },
    39: { title: 'Улун «Да Хун Пао» порционный', price: 50, unit: 'пакетик (~7–8 г)', orderUnitPlural: 'пакетика (~7–8 г)', stock: 20 },
    40: {
        title: 'Улун «Те Гуань Инь»',
        variants: [
            { label: '15 г', price: 130, stock: 7 },
            { label: '25 г', price: 210, stock: 2 },
            { label: '50 г', price: 360, stock: 1 }
        ]
    },
    41: { title: 'Улун «Те Гуань Инь» Нун Сян порционный', price: 45, unit: 'пакетик (~7–8 г)', orderUnitPlural: 'пакетика (~7–8 г)', stock: 43 },
    42: {
        title: 'Улун «Фэн Хуан Дань Цун»',
        variants: [
            { label: '15 г', price: 180, stock: 7 },
            { label: '25 г', price: 300, stock: 1 }
        ]
    },
    43: {
        title: 'Улун «Хэй Улун» (Сильная прожарка)',
        variants: [
            { label: '15 г', price: 120, stock: 10 },
            { label: '25 г', price: 200, stock: 3 },
            { label: '50 г', price: 325, stock: 1 }
        ]
    },
    44: {
        title: 'Улун «Дун Дин»',
        variants: [
            { label: '15 г', price: 140, stock: 5 },
            { label: '25 г', price: 220, stock: 2 },
            { label: '50 г', price: 380, stock: 1 }
        ]
    },
    45: {
        title: 'Красный чай Инде Инхун №9',
        variants: [
            { label: '15 г', price: 150, stock: 6 },
            { label: '25 г', price: 250, stock: 6 },
            { label: '50 г', price: 500, stock: 1 }
        ]
    },
    46: {
        title: 'Красный чай Дяньхун Цзинь Ло «Золотая Улитка»',
        variants: [
            { label: '15 г', price: 70, stock: 10 },
            { label: '25 г', price: 120, stock: 6 },
            { label: '50 г', price: 230, stock: 2 },
            { label: '100 г', price: 440, stock: 1 }
        ]
    },
    47: { title: 'Красный чай Чжэншань Сяочжун «Лапсанг Сушонг»', price: 755, unit: 'коробка (6 порций)', orderUnitPlural: 'коробки (по 6 порций)', stock: 2 },
    48: { title: 'Красный чай «Блинчик Дянь Хуна» (滇红香饼, Diānhóng Xiāng Bǐng)', price: 550, unit: 'шт', stock: 5 },
    49: {
        title: 'Зелёный чай «Люшань Юнь У» (高山云雾绿茶, Gāoshān Yún Wù Lǜ Chá — «Высокогорный Облако и Туман»)',
        variants: [
            { label: '15 г', price: 100, stock: 6 },
            { label: '25 г', price: 160, stock: 1 }
        ]
    },
    50: {
        title: 'Зелёный чай Юэчжоу Лунцзин «Колодец Дракона» (越州龙井, Yuèzhōu Lóngjǐng)',
        variants: [
            { label: '15 г', price: 120, stock: 10 },
            { label: '25 г', price: 190, stock: 6 },
            { label: '50 г', price: 380, stock: 2 },
            { label: '100 г', price: 750, stock: 1 }
        ]
    },
    51: {
        title: 'Выдержанный фуцзяньский белый чай Шоу Мэй «Брови Долголетия» (寿眉)',
        variants: [
            { label: '15 г', price: 170, stock: 10 },
            { label: '25 г', price: 270, stock: 6 },
            { label: '50 г', price: 520, stock: 2 }
        ]
    },
    52: { title: 'Чайный питомец «Золотая свинка» (Ча Чун / 茶宠)', price: 350, unit: 'шт', stock: 4 },
    53: {
        title: 'Улун «Да Хун Пао» (Стиль Аньси)',
        variants: [
            { label: '15 г', price: 120, stock: 10 },
            { label: '50 г', price: 325, stock: 1 },
            { label: '100 г', price: 600, stock: 1 }
        ]
    }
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
        const variantIndex = requestedItem?.variantIndex;
        const product = CATALOG[id];

        if (!product || !Number.isInteger(quantity) || quantity < 1) {
            return null;
        }

        let chosen = product;

        if (product.variants) {
            if (!Number.isInteger(variantIndex) || variantIndex < 0 || variantIndex >= product.variants.length) {
                return null;
            }
            const variant = product.variants[variantIndex];
            chosen = { title: product.title, price: variant.price, unit: variant.label, stock: variant.stock };
        }

        const lineKey = `${id}:${chosen === product ? -1 : variantIndex}`;

        if (usedIds.has(lineKey) || quantity > chosen.stock) {
            return null;
        }

        usedIds.add(lineKey);
        orderItems.push({
            title: chosen.title,
            price: chosen.price,
            unit: chosen.unit,
            ...(product.orderUnitPlural ? { orderUnitPlural: product.orderUnitPlural } : {}),
            quantity
        });
    }

    return orderItems;
}

async function sendTelegramMessage(botToken, chatId, message) {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text: message
        })
    });

    if (!response.ok) {
        throw new Error('Failed to send message to Telegram');
    }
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

    const friendChatId = (process.env.FRIEND_CHAT_ID || '7996165707').trim();

    try {
        await sendTelegramMessage(BOT_TOKEN, CHAT_ID, message);

        if (friendChatId && friendChatId !== CHAT_ID) {
            try {
                await sendTelegramMessage(BOT_TOKEN, friendChatId, message);
            } catch (friendError) {
                // Do not make the customer retry after the primary order was accepted.
                console.error('Failed to send order notification to friend', friendError);
            }
        }

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
