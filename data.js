// Mobile Models Database

const mobileModels = {
    "Apple": [
        "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15",
        "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14",
        "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 13 Mini",
        "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12", "iPhone 12 Mini",
        "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11",
        "iPhone XS Max", "iPhone XS", "iPhone XR", "iPhone X",
        "iPhone SE (2022)", "iPhone 8 Plus", "iPhone 8"
    ],
    "Samsung": [
        "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24",
        "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23",
        "Galaxy S22 Ultra", "Galaxy S22+", "Galaxy S22",
        "Galaxy S21 FE", "Galaxy S21 Ultra",
        "Galaxy Z Fold 5", "Galaxy Z Flip 5",
        "Galaxy A55", "Galaxy A35", "Galaxy A54", "Galaxy A34",
        "Galaxy M34", "Galaxy F54"
    ],
    "Redmi": [
        "Redmi Note 13 Pro+", "Redmi Note 13 Pro", "Redmi Note 13",
        "Redmi Note 12 Pro+", "Redmi Note 12 Pro", "Redmi Note 12",
        "Redmi 13C", "Redmi 12 5G", "Redmi 12",
        "Redmi A3", "Redmi K50i"
    ],
    "Vivo": [
        "Vivo X100 Pro", "Vivo X100",
        "Vivo V30 Pro", "Vivo V30",
        "Vivo V29 Pro", "Vivo V29",
        "Vivo T2 Pro", "Vivo T2x",
        "Vivo Y200", "Vivo Y200e", "Vivo Y17s"
    ],
    "Oppo": [
        "Oppo Reno 11 Pro", "Oppo Reno 11",
        "Oppo Reno 10 Pro+", "Oppo Reno 10",
        "Oppo F25 Pro", "Oppo F23",
        "Oppo A79", "Oppo A78", "Oppo A59"
    ],
    "Realme": [
        "Realme 12 Pro+", "Realme 12 Pro", "Realme 12+", "Realme 12x",
        "Realme 11 Pro+", "Realme 11 Pro", "Realme 11x",
        "Realme Narzo 70 Pro", "Realme Narzo 60",
        "Realme C67", "Realme C55", "Realme GT 2 Pro"
    ]
};

const getModelsByBrand = (brandName) => {
    return mobileModels[brandName] || [];
};
