const components = [
    {
        name: "App",
        type: "Layout",
        description: "Root container for Amazon homepage.",
        children: ["Navbar", "Sidebar", "MainContent"]
    },
    {
        name: "Navbar",
        type: "Navigation",
        description: "Top navigation with logo, search bar, cart, and account.",
        children: ["Logo", "SearchBar", "NavLinks", "Cart"]
    },
    {
        name: "Logo",
        type: "UI Element",
        description: "Amazon logo linking to homepage.",
        children: []
    },
    {
        name: "Search Bar",
        type: "Input",
        description: "Search input for products.",
        children: []
    },
    {
        name: "NavLinks",
        type: "Navigation",
        description: "Links like Account, Orders, Prime.",
        children: []
    },
    {
        name: "Cart",
        type: "UI Element",
        description: "Shopping cart icon with item count.",
        children: []
    },
    {
        name: "Sidebar",
        type: "Navigation",
        description: "Category menu (Electronics, Fashion, etc.).",
        children: ["CategoryItem"]
    },
    {
        name: "Category Item",
        type: "UI Element",
        description: "Single category link.",
        children: []
    },
    {
        name: "Main Content",
        type: "Layout",
        description: "Main area displaying products.",
        children: ["Banner", "Product Grid"]
    },
    {
        name: "Banner",
        type: "Content",
        description: "Top promotional carousel/banner.",
        children: []
    },
    {
        name: "Product Grid",
        type: "Layout",
        description: "Grid displaying product cards.",
        children: ["Product Card"]
    },
    {
        name: "Product Card",
        type: "Content",
        description: "Individual product display.",
        children: ["ProductImage", "ProductInfo"]
    },
    {
        name: "Product Image",
        type: "UI Element",
        description: "Product image preview.",
        children: []
    },
    {
        name: "Product Info",
        type: "Content",
        description: "Title, price, rating, and details.",
        children: []
    }
];

function buildTree() {
    const treeBox = document.getElementById("tree");

    const lines = [
        "App",
        "├── Navbar",
        "│   ├── Logo",
        "│   ├── Search Bar",
        "│   ├── NavLinks",
        "│   └── Cart",
        "├── Sidebar",
        "│   └── Category Item (repeated)",
        "└── Main Content",
        "    ├── Banner",
        "    └── Product Grid",
        "        └── Product Card (repeated)",
        "            ├── Product Image",
        "            └── Product Info"
    ];

    let html = "";

    lines.forEach(line => {
        components.forEach(comp => {
            if (line.includes(comp.name)) {
                line = line.replace(comp.name, `<span class="label">${comp.name}</span>`);
            }
        });
        html += line + "\n";
    });

    treeBox.innerHTML = html;
}

function displayComponents() {
    const container = document.getElementById("components");

    let html = "";

    components.forEach(comp => {
        html += `<div class="comp-card">
            <h3>${comp.name}</h3>
            <span class="tag">${comp.type}</span>
            <p>${comp.description}</p>`;

        if (comp.children.length > 0) {
            html += `<div class="children">Children: `;
            html += comp.children.map(c => `<span>${c}</span>`).join(", ");
            html += `</div>`;
        }

        html += `</div>`;
    });

    container.innerHTML = html;
}

function displaySummary() {
    const container = document.getElementById("summary");

    let typeCounts = {};
    let parentCount = 0;
    let leafCount = 0;

    components.forEach(c => {
        typeCounts[c.type] = (typeCounts[c.type] || 0) + 1;
        if (c.children.length > 0) parentCount++;
        else leafCount++;
    });

    let html = `<table>
        <tr><th>Metric</th><th>Value</th></tr>
        <tr><td>Website</td><td>Amazon</td></tr>
        <tr><td>Total Components</td><td>${components.length}</td></tr>
        <tr><td>Parent Components</td><td>${parentCount}</td></tr>
        <tr><td>Leaf Components</td><td>${leafCount}</td></tr>`;

    for (let type in typeCounts) {
        html += `<tr><td>${type}</td><td>${typeCounts[type]}</td></tr>`;
    }

    html += `</table>`;

    container.innerHTML = html;
}

buildTree();
displayComponents();
displaySummary();