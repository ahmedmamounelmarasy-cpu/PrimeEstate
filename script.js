const properties = [
    {
        id: 1,
        title: 'فيلا فاخرة في القاهرة الجديدة',
        price: 8500000,
        location: 'القاهرة الجديدة، القاهرة',
        city: 'cairo',
        type: 'villa',
        bedrooms: 5,
        bathrooms: 4,
        area: 450,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
        images: [
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
        ],
        badge: 'مميز',
        description: 'فيلا فاخرة في أحد أرقى أحياء القاهرة الجديدة، تتميز بتصميم عصري وتشطيبات فائقة الجودة مع حديقة خاصة.',
        amenities: ['مسبح', 'موقف سيارات', 'حديقة', 'تكييف مركزي', 'نظام أمن', 'مخزن', 'مطبخ مجهز', 'غرفة خادمة']
    },
    {
        id: 2,
        title: 'شقة فاخرة في الزمالك',
        price: 4200000,
        location: 'الزمالك، الجيزة',
        city: 'giza',
        type: 'apartment',
        bedrooms: 3,
        bathrooms: 3,
        area: 220,
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
        images: [
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200',
            'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200'
        ],
        badge: 'جديد',
        description: 'شقة فاخرة في قلب الزمالك، في موقع متميز بالقرب من النيل.',
        amenities: ['إطلالة على النيل', 'مسبح', 'جيم', 'موقف سيارات', 'تكييف', 'نظام أمن', 'إنترنت فائق السرعة']
    },
    {
        id: 3,
        title: 'بنتهاوس في سيدي عبد الرحمن',
        price: 12000000,
        location: 'سيدي عبد الرحمن، الساحل الشمالي',
        city: 'north_coast',
        type: 'penthouse',
        bedrooms: 4,
        bathrooms: 4,
        area: 380,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
        images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
            'https://images.unsplash.com/photo-1560448075-bb689726b184?w=1200',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'
        ],
        badge: 'مميز',
        description: 'بنتهاوس فاخر بإطلالة بانورامية على البحر في سيدي عبد الرحمن.',
        amenities: ['إطلالة بحرية', 'سطح خاص', 'مصعد خاص', 'جيم', 'ساونا', 'موقف سيارات', 'نظام أمن', 'أكوا بارك']
    },
    {
        id: 4,
        title: 'شقة في مورسى عبد العزيز',
        price: 1800000,
        location: 'مورسى عبد العزيز، الإسكندرية',
        city: 'alexandria',
        type: 'apartment',
        bedrooms: 3,
        bathrooms: 2,
        area: 180,
        image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800',
        images: [
            'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200'
        ],
        badge: 'حصري',
        description: 'شقة أنيقة في مورسى عبد العزيز، بإطلالة على البحر.',
        amenities: ['إطلالة بحرية', 'تكييف', 'مصعد', 'نظام أمن', 'إنترنت']
    },
    {
        id: 5,
        title: 'فيلا في شرم الشيخ',
        price: 7500000,
        location: 'نابق، شرم الشيخ',
        city: 'sharm',
        type: 'villa',
        bedrooms: 6,
        bathrooms: 5,
        area: 520,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
        images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'
        ],
        badge: 'مميز',
        description: 'فيلا فاخرة في شرم الشيخ، مع حديقة كبيرة وملعب رياضي.',
        amenities: ['حديقة كبيرة', 'مسبح', 'موقف سيارات', 'جيم', 'ساونا', 'نظام أمن', 'مخزن', 'ملعب رياضي']
    },
    {
        id: 6,
        title: 'مكتب تجاري في ميدان طلعت حرب',
        price: 2500000,
        location: 'ميدان طلعت حرب، القاهرة',
        city: 'cairo',
        type: 'office',
        bedrooms: 0,
        bathrooms: 2,
        area: 150,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200',
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200'
        ],
        badge: 'جديد',
        description: 'مكتب تجاري فاخر في ميدان طلعت حرب، مناسب للشركات.',
        amenities: ['موقع متميز', 'تكييف مركزي', 'إنترنت فائق السرعة', 'موقف سيارات', 'نظام أمن', 'مصعد']
    },
    {
        id: 7,
        title: 'شقة في مدينة نصر',
        price: 1200000,
        location: 'مدينة نصر، القاهرة',
        city: 'cairo',
        type: 'apartment',
        bedrooms: 2,
        bathrooms: 2,
        area: 130,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
        images: [
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
            'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200'
        ],
        badge: '',
        description: 'شقة أنيقة في مدينة نصر، بالقرب من جميع الخدمات والمواصلات.',
        amenities: ['تكييف', 'مصعد', 'موقف سيارات', 'نظام أمن']
    },
    {
        id: 8,
        title: 'شالية في الغردقة',
        price: 3200000,
        location: 'الغردقة، البحر الأحمر',
        city: 'hurghada',
        type: 'apartment',
        bedrooms: 3,
        bathrooms: 3,
        area: 200,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
        images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
        ],
        badge: 'جديد',
        description: 'شالية عصرية في الغردقة، مع إطلالة خضراء وبيئة هادئة.',
        amenities: ['حديقة', 'مسبح', 'موقف سيارات', 'تكييف', 'نظام أمن', 'مطبخ مجهز', 'إطلالة بحرية']
    },
    {
        id: 9,
        title: 'فيلا في 6 أكتوبر',
        price: 5800000,
        location: 'الشيخ زايد، 6 أكتوبر',
        city: 'giza',
        type: 'villa',
        bedrooms: 4,
        bathrooms: 4,
        area: 400,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
        images: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
            'https://images.unsplash.com/photo-1560448075-bb689726b184?w=1200'
        ],
        badge: 'حصري',
        description: 'فيلا فاخرة في الشيخ زايد، بإطلالة ساحرة.',
        amenities: ['مسبح', 'مصعد خاص', 'جيم', 'ساونا', 'موقف سيارات', 'نظام أمن', 'حديقة كبيرة']
    },
    {
        id: 10,
        title: 'شقة في الهرم',
        price: 950000,
        location: 'الهرم، الجيزة',
        city: 'giza',
        type: 'apartment',
        bedrooms: 3,
        bathrooms: 2,
        area: 160,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200'
        ],
        badge: '',
        description: 'شقة مريحة في الحي الهادئ بالهرم، بالقرب من الهرمات.',
        amenities: ['تكييف', 'مصعد', 'موقف سيارات', 'نظام أمن']
    },
    {
        id: 11,
        title: 'فيلا في مارينا',
        price: 15000000,
        location: 'مارينا، الساحل الشمالي',
        city: 'north_coast',
        type: 'villa',
        bedrooms: 6,
        bathrooms: 5,
        area: 550,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
        images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'
        ],
        badge: 'مميز',
        description: 'فيلا سوبر لوكس في مارينا، بإطلالة على البحر والبحيرة.',
        amenities: ['مسبح خاص', 'حديقة كبيرة', 'موقف سيارات', 'جيم', 'ساونا', 'نظام أمن', 'مخزن', 'ملعب']
    },
    {
        id: 12,
        title: 'شقة في مدينة العبور',
        price: 750000,
        location: 'مدينة العبور، القاهرة',
        city: 'cairo',
        type: 'apartment',
        bedrooms: 2,
        bathrooms: 1,
        area: 110,
        image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800',
        images: [
            'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200'
        ],
        badge: '',
        description: 'شقة اقتصادية في مدينة العبور، مناسبة للعائلات الصغيرة.',
        amenities: ['تكييف', 'مصعد', 'موقف سيارات']
    },
    {
        id: 13,
        title: 'بنتهاوس في الجديدة',
        price: 9500000,
        location: 'التجمع الخامس، القاهرة الجديدة',
        city: 'cairo',
        type: 'penthouse',
        bedrooms: 4,
        bathrooms: 4,
        area: 420,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
        images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
            'https://images.unsplash.com/photo-1560448075-bb689726b184?w=1200',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'
        ],
        badge: 'جديد',
        description: 'بنتهاوس فاخر في التجمع الخامس، بتحسينات كاملة.',
        amenities: ['سطح خاص', 'مصعد خاص', 'جيم', 'مسبح', 'موقف سيارات', 'نظام أمن', 'تكييف مركزي']
    },
    {
        id: 14,
        title: 'شالية في دهب',
        price: 2800000,
        location: 'دهب، سيناء',
        city: 'sharm',
        type: 'apartment',
        bedrooms: 2,
        bathrooms: 2,
        area: 150,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
        images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
        ],
        badge: '',
        description: 'شالية أنيقة في دهب، مناسبة للاستخدام السياحي أو السكن الدائم.',
        amenities: ['إطلالة بحرية', 'مسبح', 'موقف سيارات', 'تكييف', 'نظام أمن']
    },
    {
        id: 15,
        title: 'مكتب في المعادي',
        price: 1800000,
        location: 'المعادي، القاهرة',
        city: 'cairo',
        type: 'office',
        bedrooms: 0,
        bathrooms: 1,
        area: 100,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200',
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200'
        ],
        badge: '',
        description: 'مكتب أنيق في المعادي، مناسبة للمحاماة أو الاستشارات.',
        amenities: ['موقع متميز', 'تكييف', 'مصعد', 'نظام أمن']
    },
    {
        id: 16,
        title: 'فيلا في الصف',
        price: 3500000,
        location: 'الصف، الجيزة',
        city: 'giza',
        type: 'villa',
        bedrooms: 4,
        bathrooms: 3,
        area: 350,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
        images: [
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
        ],
        badge: 'جديد',
        description: 'فيلا عصرية في الصف، بحديقة واسعة.',
        amenities: ['حديقة', 'مسبح', 'موقف سيارات', 'تكييف', 'نظام أمن', 'مطبخ مجهز']
    },
    {
        id: 17,
        title: 'شقة في سموحة',
        price: 2200000,
        location: 'سموحة، الإسكندرية',
        city: 'alexandria',
        type: 'apartment',
        bedrooms: 3,
        bathrooms: 2,
        area: 200,
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
        images: [
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200',
            'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200'
        ],
        badge: 'حصري',
        description: 'شقة فاخرة في سموحة، بالقرب من مول سموحة.',
        amenities: ['تكييف', 'مصعد', 'موقف سيارات', 'نظام أمن', 'جيم']
    },
    {
        id: 18,
        title: 'فيلا في رأس سدر',
        price: 4800000,
        location: 'رأس سدر، سيناء',
        city: 'sharm',
        type: 'villa',
        bedrooms: 4,
        bathrooms: 3,
        area: 300,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
        images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'
        ],
        badge: '',
        description: 'فيلا هادئة في رأس سدر، مناسبة للاسترخاء.',
        amenities: ['حديقة', 'مسبح', 'موقف سيارات', 'تكييف', 'نظام أمن']
    }
];

const agents = [
    {
        name: 'أحمد محمد',
        role: 'وسيط عقاري رئيسي',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300'
    },
    {
        name: 'سارة أحمد',
        role: 'مستشارة عقارية',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300'
    },
    {
        name: 'محمد علي',
        role: 'خبير عقارات فاخرة',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300'
    },
    {
        name: 'فاطمة حسن',
        role: 'مديرة مبيعات',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300'
    }
];

let favorites = JSON.parse(localStorage.getItem('primeEstateFavorites')) || [];

document.addEventListener('DOMContentLoaded', function() {
    renderProperties();
    renderAgents();
    updateFavoritesCount();
    initEventListeners();
    calculateMortgage();
});

function renderProperties(filteredProperties = properties) {
    const grid = document.getElementById('propertiesGrid');
    grid.innerHTML = filteredProperties.map(property => `
        <div class="property-card" data-id="${property.id}">
            <div class="property-image" style="background-image: url('${property.image}')">
                ${property.badge ? `<span class="property-badge">${property.badge}</span>` : ''}
                <button class="property-favorite ${favorites.includes(property.id) ? 'active' : ''}" data-id="${property.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="property-content">
                <div class="property-price">${formatNumber(property.price)} جنيه</div>
                <div class="property-title">${property.title}</div>
                <div class="property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${property.location}
                </div>
                <div class="property-features">
                    <div class="property-feature">
                        <i class="fas fa-bed"></i>
                        ${property.bedrooms} غرف
                    </div>
                    <div class="property-feature">
                        <i class="fas fa-bath"></i>
                        ${property.bathrooms} حمام
                    </div>
                    <div class="property-feature">
                        <i class="fas fa-vector-square"></i>
                        ${property.area} م²
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.property-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.property-favorite')) {
                const id = parseInt(card.dataset.id);
                openPropertyModal(id);
            }
        });
    });

    document.querySelectorAll('.property-favorite').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            toggleFavorite(id);
        });
    });
}

function renderAgents() {
    const grid = document.getElementById('agentsGrid');
    grid.innerHTML = agents.map(agent => `
        <div class="agent-card">
            <div class="agent-avatar" style="background-image: url('${agent.avatar}')"></div>
            <div class="agent-name">${agent.name}</div>
            <div class="agent-role">${agent.role}</div>
            <div class="agent-social">
                <a href="#"><i class="fab fa-whatsapp"></i></a>
                <a href="#"><i class="fab fa-linkedin-in"></i></a>
                <a href="#"><i class="fas fa-envelope"></i></a>
            </div>
        </div>
    `).join('');
}

function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('primeEstateFavorites', JSON.stringify(favorites));
    updateFavoritesCount();
    renderProperties(getFilteredProperties());
}

function updateFavoritesCount() {
    document.getElementById('favoritesCount').textContent = favorites.length;
}

function getFilteredProperties() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const city = document.getElementById('cityFilter').value;
    const type = document.getElementById('typeFilter').value;
    const priceRange = document.getElementById('priceFilter').value;
    const bedroom = document.getElementById('bedroomFilter').value;

    return properties.filter(property => {
        let match = true;

        if (search) {
            match = match && (property.title.toLowerCase().includes(search) || property.location.toLowerCase().includes(search));
        }

        if (city) {
            match = match && property.city === city;
        }

        if (type) {
            match = match && property.type === type;
        }

        if (priceRange) {
            if (priceRange === '10000000+') {
                match = match && property.price >= 10000000;
            } else {
                const [min, max] = priceRange.split('-').map(Number);
                match = match && property.price >= min && property.price <= max;
            }
        }

        if (bedroom) {
            if (bedroom === '4') {
                match = match && property.bedrooms >= 4;
            } else {
                match = match && property.bedrooms === parseInt(bedroom);
            }
        }

        return match;
    });
}

function openPropertyModal(id) {
    const property = properties.find(p => p.id === id);
    if (!property) return;

    const modal = document.getElementById('propertyModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div class="modal-gallery" style="background-image: url('${property.images[0]}')"></div>
        <div class="modal-body">
            <div class="modal-header">
                <div>
                    <h2 class="modal-title">${property.title}</h2>
                    <div class="modal-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${property.location}
                    </div>
                </div>
                <div class="modal-price">${formatNumber(property.price)} جنيه</div>
            </div>
            <div class="modal-features-grid">
                <div class="modal-feature">
                    <div class="modal-feature-icon"><i class="fas fa-bed"></i></div>
                    <div class="modal-feature-label">الغرف</div>
                    <div class="modal-feature-value">${property.bedrooms}</div>
                </div>
                <div class="modal-feature">
                    <div class="modal-feature-icon"><i class="fas fa-bath"></i></div>
                    <div class="modal-feature-label">الحمامات</div>
                    <div class="modal-feature-value">${property.bathrooms}</div>
                </div>
                <div class="modal-feature">
                    <div class="modal-feature-icon"><i class="fas fa-vector-square"></i></div>
                    <div class="modal-feature-label">المساحة</div>
                    <div class="modal-feature-value">${property.area} م²</div>
                </div>
                <div class="modal-feature">
                    <div class="modal-feature-icon"><i class="fas fa-building"></i></div>
                    <div class="modal-feature-label">النوع</div>
                    <div class="modal-feature-value">${getTypeName(property.type)}</div>
                </div>
            </div>
            <div class="modal-section">
                <h3>الوصف</h3>
                <p class="modal-description">${property.description}</p>
            </div>
            <div class="modal-section">
                <h3>المرافق</h3>
                <div class="modal-amenities">
                    ${property.amenities.map(a => `
                        <div class="amenity-item">
                            <i class="fas fa-check-circle"></i>
                            ${a}
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="modal-section">
                <h3>الموقع</h3>
                <div class="modal-map"></div>
            </div>
            <div class="modal-section">
                <div class="modal-booking">
                    <h3>حجز معاينة</h3>
                    <div class="form-group">
                        <input type="text" placeholder="الاسم الكامل">
                        <input type="tel" placeholder="رقم الهاتف">
                    </div>
                    <div class="form-group">
                        <input type="date">
                        <input type="time">
                    </div>
                    <button class="btn-gold btn-full">حجز الآن</button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closePropertyModal() {
    document.getElementById('propertyModal').classList.remove('active');
}

function getTypeName(type) {
    const types = {
        'apartment': 'شقة',
        'villa': 'فيلا',
        'penthouse': 'بنتهاوس',
        'office': 'مكتب'
    };
    return types[type] || type;
}

function formatNumber(num) {
    return num.toLocaleString('en-US');
}

function calculateMortgage() {
    const price = parseFloat(document.getElementById('propertyPrice').value);
    const downPercent = parseFloat(document.getElementById('downPayment').value);
    const term = parseFloat(document.getElementById('loanTerm').value);
    const rate = parseFloat(document.getElementById('interestRate').value);

    const downPayment = price * (downPercent / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = rate / 100 / 12;
    const totalPayments = term * 12;

    let monthlyPayment = 0;
    if (monthlyRate > 0) {
        monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    } else {
        monthlyPayment = loanAmount / totalPayments;
    }

    document.getElementById('priceValue').textContent = formatNumber(price);
    document.getElementById('downValue').textContent = downPercent;
    document.getElementById('termValue').textContent = term;
    document.getElementById('rateValue').textContent = rate;
    document.getElementById('monthlyPayment').textContent = formatNumber(Math.round(monthlyPayment));
}

function initEventListeners() {
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    ['searchInput', 'cityFilter', 'typeFilter', 'priceFilter', 'bedroomFilter'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
            renderProperties(getFilteredProperties());
        });
        document.getElementById(id).addEventListener('change', () => {
            renderProperties(getFilteredProperties());
        });
    });

    document.getElementById('modalClose').addEventListener('click', closePropertyModal);
    document.getElementById('propertyModal').addEventListener('click', (e) => {
        if (e.target.id === 'propertyModal') {
            closePropertyModal();
        }
    });

    ['propertyPrice', 'downPayment', 'loanTerm', 'interestRate'].forEach(id => {
        document.getElementById(id).addEventListener('input', calculateMortgage);
    });

    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('شكراً لتواصلك معنا! سنرد عليك قريباً.');
        e.target.reset();
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}
