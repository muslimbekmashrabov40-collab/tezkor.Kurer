document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // 1. Token va Chat ID
    const botToken = "8654708676:AAH946Und5hkCsMvx6rVCbH5vR-AtesnfXg";
    const chatId = "8807783366";

    // 2. HTML dagi barcha maydonlardan ma'lumotlarni yig'ib olish
    const name = document.getElementById('senderName').value;
    const phone = document.getElementById('senderPhone').value;
    const pickup = document.getElementById('pickupAddress').value;
    const delivery = document.getElementById('deliveryAddress').value;
    const desc = document.getElementById('packageDesc').value;
    
    const deliverySelect = document.getElementById('deliveryType');
    const deliveryTypeText = deliverySelect.options[deliverySelect.selectedIndex].text;
    
    const paymentType = document.getElementById('paymentType').value;
    const note = document.getElementById('orderNote').value;
    const price = document.getElementById('displayPrice').innerText;

    // 3. Telegramga yuboriladigan xabar matni
    const text = `📦 *Yangi Kurer Buyurtmasi!*\n\n` +
                 `👤 *Ism:* ${name}\n` +
                 `📞 *Tel:* ${phone}\n` +
                 `📍 *Qayerdan:* ${pickup}\n` +
                 `🏁 *Qayerga:* ${delivery}\n` +
                 `📦 *Yuk tavsifi:* ${desc}\n` +
                 `🚚 *Yetkazish turi:* ${deliveryTypeText}\n` +
                 `💳 *To'lov turi:* ${paymentType}\n` +
                 `📝 *Izoh:* ${note ? note : "Izoh yo'q"}\n` +
                 `💰 *Narx:* ${price}`;

    // 4. Telegram API ga POST so'rov yuborish (tugma va chiroyli format bilan)
    fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text: text,
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [[
                    { text: "✅ To'landi deb belgilash", callback_data: "paid" }
                ]]
            }
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.ok) {
            // Muvaffaqiyatli ketganda muvaffaqiyat modal oynasini chiqarish
            const modal = document.getElementById('successModal');
            if (modal) {
                modal.style.display = 'flex';
            }
            // Formani tozalash
            document.getElementById('orderForm').reset();
        } else {
            alert("Xatolik: " + data.description);
        }
    })
    .catch(error => {
        console.error('Xato:', error);
        alert("Internet bilan bog'liq muammo yuz berdi.");
    });
});

// Modal oynadagi "Tushunarli" tugmasi bosilganda oynani yopish
const closeModalBtn = document.getElementById('closeModalBtn');
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', function() {
        document.getElementById('successModal').style.display = 'none';
    });
}