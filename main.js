const destinations = [
    { name: "Amalfi Coast, Italy", price: "$12,500", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80", info: "Private villa stays with breathtaking Mediterranean views." },
    { name: "Maldives Private Island", price: "$25,000", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=400&q=80", info: "Overwater bungalows with personal butler service." },
    { name: "Santorini, Greece", price: "$9,800", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=400&q=80", info: "Sunsets over the Aegean from your private infinity pool." },
    { name: "Bora Bora, French Polynesia", price: "$18,000", img: "https://images.unsplash.com/photo-1505881502353-a1986add3732?auto=format&fit=crop&w=400&q=80", info: "Crystal clear lagoons and Mount Otemanu horizons." },
    { name: "St. Moritz, Switzerland", price: "$15,200", img: "https://images.unsplash.com/photo-1517044493194-ed44da95c27f?auto=format&fit=crop&w=400&q=80", info: "Elite skiing and five-star alpine hospitality." },
    { name: "Kyoto, Japan", price: "$11,000", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80", info: "Serene temples and exclusive Ryokan experiences." },
    { name: "Safari in Serengeti", price: "$22,000", img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=400&q=80", info: "Private luxury tented camps and wild excursions." },
    { name: "Patagonia, Chile", price: "$14,500", img: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?auto=format&fit=crop&w=400&q=80", info: "The edge of the world in uncompromising comfort." },
    { name: "Courchevel, France", price: "$19,000", img: "https://images.unsplash.com/photo-1482867996988-29ec3aee816d?auto=format&fit=crop&w=400&q=80", info: "Michelin-starred dining and world-class slopes." },
    { name: "Udaipur, India", price: "$8,500", img: "https://images.unsplash.com/photo-1541018939203-36eeab22c954?auto=format&fit=crop&w=400&q=80", info: "Experience the royalty of the Lake Palace." },
    { name: "Monaco Grand Prix", price: "$30,000", img: "https://images.unsplash.com/photo-1527506330426-8385792a43fb?auto=format&fit=crop&w=400&q=80", info: "Yacht-side viewing of the world's most elite race." },
    { name: "Aspen, Colorado", price: "$16,000", img: "https://images.unsplash.com/photo-1486915307544-b1ae7d33a214?auto=format&fit=crop&w=400&q=80", info: "Luxury chalets and exclusive winter mountain life." },
    { name: "Seychelles Islands", price: "$21,000", img: "https://images.unsplash.com/photo-1589519160732-57fc498494f8?auto=format&fit=crop&w=400&q=80", info: "Untouched beaches and legendary private retreats." },
    { name: "Tuscany, Italy", price: "$13,200", img: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=400&q=80", info: "Vineyard estates and Renaissance history." },
    { name: "Machu Picchu Luxury Train", price: "$10,500", img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=400&q=80", info: "The Belmond Hiram Bingham experience through the Andes." },
    { name: "Reykjavik, Iceland", price: "$14,000", img: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=400&q=80", info: "Northern lights from your private thermal lagoon." },
    { name: "The Hamptons, NY", price: "$28,000", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", info: "Oceanfront estates and elite social scenes." },
    { name: "Queenstown, NZ", price: "$12,000", img: "https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&w=400&q=80", info: "Adventure meets elegance in the Southern Alps." },
    { name: "Dubai Desert Safari", price: "$17,500", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80", info: "Royal desert retreats under the Arabian stars." },
    { name: "Galapagos Islands Cruise", price: "$24,000", img: "https://images.unsplash.com/photo-1544413660-299165566b1d?auto=format&fit=crop&w=400&q=80", info: "Small-ship luxury yachting through unique wildlife." }
];

document.addEventListener('DOMContentLoaded', () => {
    // Inject Destinations
    const grid = document.getElementById('destinationsGrid');
    destinations.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'dest-card fade-in';
        card.innerHTML = `
            <div class="dest-img" style="background-image: url('${dest.img}')"></div>
            <div class="dest-info">
                <h3>${dest.name}</h3>
                <p>${dest.info}</p>
                <div class="dest-price">${dest.price}</div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Cursor Glow Effect
    const cursor = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // AI Chat Logic (Mock)
    const chatWindow = document.getElementById('chatWindow');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');

    function addMessage(text, isUser) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        msgDiv.textContent = text;
        chatWindow.appendChild(msgDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    sendBtn.addEventListener('click', handleChat);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });

    function handleChat() {
        const text = userInput.value.trim();
        if (!text) return;

        addMessage(text, true);
        userInput.value = '';

        // Mock AI Response
        setTimeout(() => {
            const responses = [
                "Based on your preference, I recommend the Amalfi Coast for its unparalleled romance and culture.",
                "If you're seeking true isolation, a private island in the Maldives is perfect for you.",
                "For the adventurous elite, the Serengeti safari offers a unique blend of wild and luxury.",
                "Ah, a connoisseur of winter. Courchevel or St. Moritz would suit your standards perfectly.",
                "The cultural richness of Kyoto paired with a private Ryokan stay sounds like your ideal escape."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, false);
        }, 800);
    }
});
