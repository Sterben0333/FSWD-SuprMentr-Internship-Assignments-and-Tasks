let treeData = [];
let expandedNodes = {};
let searchQuery = '';

const loadBtn = document.getElementById('loadBtn');
const resetBtn = document.getElementById('resetBtn');
const searchInput = document.getElementById('searchInput');
const treeContainer = document.getElementById('treeContainer');
const statusMessage = document.getElementById('statusMessage');

loadBtn.addEventListener('click', loadData);
resetBtn.addEventListener('click', resetTree);
searchInput.addEventListener('input', function () {
  searchQuery = this.value.toLowerCase();
  renderTree();
});

function getFileIcon(name) {
  if (name.includes('.pdf')) return '📄';
  if (name.includes('.txt')) return '📝';
  if (name.includes('.json')) return '⚙️';
  if (name.includes('.img')) return '🖼️';
  return '📋';
}

function createMockFolderTree(users) {
  return users.slice(0, 5).map(user => ({
    id: 'user-' + user.id,
    name: user.name,
    type: 'folder',
    children: [
      {
        id: 'projects-' + user.id,
        name: 'Projects',
        type: 'folder',
        children: [
          { id: 'p1-' + user.id, name: 'Plan.pdf', type: 'file' },
          { id: 'p2-' + user.id, name: 'Notes.txt', type: 'file' }
        ]
      },
      {
        id: 'docs-' + user.id,
        name: 'Documents',
        type: 'folder',
        children: [
          { id: 'd1-' + user.id, name: 'Report.pdf', type: 'file' }
        ]
      },
      { id: 'readme-' + user.id, name: 'README.txt', type: 'file' }
    ]
  }));
}

function toggleNode(id) {
  expandedNodes[id] = !expandedNodes[id];
  renderTree();
}

function renderTree() {
  treeContainer.innerHTML = '';

  if (treeData.length === 0) {
    treeContainer.innerHTML = '<p>No data loaded</p>';
    return;
  }

  treeData.forEach(node => {
    treeContainer.innerHTML += renderNode(node);
  });

  attachListeners();
}

function renderNode(node) {
  const isFolder = node.type === 'folder';
  const isExpanded = expandedNodes[node.id];

  let html = `<div class="tree-node">`;

  if (isFolder) {
    html += `
      <div class="folder-card" data-id="${node.id}">
        <span class="icon">${isExpanded ? '📂' : '📁'}</span>
        <strong>${node.name}</strong>
      </div>
    `;

    if (isExpanded && node.children) {
      node.children.forEach(child => {
        html += renderNode(child);
      });
    }
  } else {
    html += `
      <div class="file-pill">
        ${getFileIcon(node.name)} ${node.name}
      </div>
    `;
  }

  html += `</div>`;
  return html;
}

function attachListeners() {
  document.querySelectorAll('.folder-card').forEach(el => {
    el.addEventListener('click', function () {
      const id = this.getAttribute('data-id');
      toggleNode(id);
    });
  });
}

function loadData() {
  statusMessage.textContent = "Loading...";

  fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => {
      treeData = createMockFolderTree(data);
      expandedNodes = {};
      statusMessage.textContent = "Loaded successfully!";
      renderTree();
    })
    .catch(() => {
      statusMessage.textContent = "Error loading data";
    });
}

function resetTree() {
  treeData = [];
  expandedNodes = {};
  searchQuery = '';
  searchInput.value = '';
  treeContainer.innerHTML = '';
  statusMessage.textContent = "Reset complete";
}