// Banco de Dados de Imagens Reais (Unsplash Premium)
const CARROS = [
    { nome: "Porsche 911 GT3 RS", preco: "R$ 1.950.000", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" },
    { nome: "Lamborghini Aventador", preco: "R$ 4.200.000", img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
    { nome: "Ferrari 488 Pista", preco: "R$ 3.800.000", img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800" },
    { nome: "McLaren 720S", preco: "R$ 2.900.000", img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800" },
    { nome: "Aston Martin Vantage", preco: "R$ 1.850.000", img: "https://images.unsplash.com/photo-1603584173870-7f37fe4eac4f?w=800" },
    { nome: "Rolls-Royce Ghost", preco: "R$ 5.100.000", img: "https://images.unsplash.com/photo-1631215333159-8664684b069d?w=800" },
    { nome: "Bugatti Chiron", preco: "R$ 25.000.000", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800" },
    { nome: "Mercedes-AMG GT", preco: "R$ 1.400.000", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800" },
    { nome: "Audi R8 V10", preco: "R$ 1.200.000", img: "https://images.unsplash.com/photo-1606152424101-ad2f9a287bd6?w=800" },
    { nome: "Maserati MC20", preco: "R$ 2.500.000", img: "https://images.unsplash.com/photo-1617650728468-8581e439c864?w=800" },
    { nome: "Porsche Taycan Turbo", preco: "R$ 1.100.000", img: "https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800" },
    { nome: "Bentley Continental", preco: "R$ 2.300.000", img: "https://images.unsplash.com/photo-1621359953476-b16299ca2761?w=800" },
    { nome: "Ferrari Roma", preco: "R$ 2.450.000", img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800" },
    { nome: "Lamborghini Huracán", preco: "R$ 3.100.000", img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800" },
    { nome: "McLaren Artura", preco: "R$ 2.100.000", img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800" },
    { nome: "Porsche GT2 RS", preco: "R$ 3.500.000", img: "https://images.unsplash.com/photo-1611821064119-219e954777b7?w=800" },
    { nome: "Ford GT", preco: "R$ 8.000.000", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800" },
    { nome: "Range Rover SV", preco: "R$ 1.600.000", img: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=800" },
    { nome: "BMW M8 Competition", preco: "R$ 1.250.000", img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800" },
    { nome: "Koenigsegg Regera", preco: "R$ 18.000.000", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800" }
];

// Renderização Dinâmica
const container = document.getElementById('car-container');

function init() {
    CARROS.forEach((car, index) => {
        container.innerHTML += `
            <div class="car-card" style="transition-delay: ${index * 0.1}s">
                <div class="car-img-box">
                    <img src="${car.img}" alt="${car.nome}" loading="lazy">
                </div>
                <div class="car-info">
                    <h3>${car.nome}</h3>
                    <p class="car-price">${car.preco}</p>
                    <button class="btn-auth" style="width: 100%; margin-top: 20px" onclick="openAuth()">SOLICITAR PROPOSTA</button>
                </div>
            </div>
        `;
    });
}

// Controle de Modal
function openAuth() {
    document.getElementById('auth-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeAuth() {
    document.getElementById('auth-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fechar loader
window.addEventListener('load', () => {
    init();
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
    }, 1500);
});