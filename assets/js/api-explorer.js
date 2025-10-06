// api-explorer.js

// Basic API Explorer functionality

const apiCollections = document.querySelectorAll('.collection');
const apiEndpoints = document.querySelectorAll('.endpoint');
const apiDoc = document.getElementById('api-doc');
const apiResponse = document.getElementById('api-response');
const apiResponseCode = apiResponse.querySelector('.response-code code');

// Sample API details object
const API_DATA = {
    'get-users': {
        method: 'GET',
        path: '/api/users',
        description: 'Retrieve all users',
        params: [
            { name: 'limit', type: 'integer', required: false, description: 'Number of users to return (max 100)' },
            { name: 'offset', type: 'integer', required: false, description: 'Number of users to skip' },
        ],
        responseExample: `{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "meta": {
    "total": 150,
    "limit": 10,
    "offset": 0
  }
}`,
        status: 200
    },
    // Add other endpoints...
};

// UI State
let currentEndpoint = 'get-users';

apiCollections.forEach(collection => {
    collection.querySelector('.collection-header').addEventListener('click', () => {
        apiCollections.forEach(c => c.classList.remove('active'));
        collection.classList.add('active');
    });
});

apiEndpoints.forEach(endpoint => {
    endpoint.addEventListener('click', () => {
        apiEndpoints.forEach(e => e.classList.remove('active'));
        endpoint.classList.add('active');
        const endpointKey = endpoint.getAttribute('data-endpoint');
        currentEndpoint = endpointKey;
        updateAPIDocumentation();
    });
});

const tabButtons = apiDoc.querySelectorAll('.tab-btn');
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        button.classList.add('active');

        const tab = button.getAttribute('data-tab');
        apiDoc.querySelectorAll('.tab-content').forEach(tc => {
            tc.classList.remove('active');
            if(tc.id === `${tab}-tab`) {
                tc.classList.add('active');
            }
        });
    });
});

function updateAPIDocumentation() {
    const data = API_DATA[currentEndpoint];
    if(!data) return;

    // Update method and path
    apiDoc.querySelector('.endpoint-method').textContent = data.method;
    apiDoc.querySelector('.endpoint-path').textContent = data.path;
    apiDoc.querySelector('.endpoint-description').textContent = data.description;

    // Update parameters
    const paramsTab = document.getElementById('params-tab');
    paramsTab.innerHTML = '';
    if(data.params && data.params.length > 0) {
        const paramGroup = document.createElement('div');
        paramGroup.classList.add('param-group');
        const title = document.createElement('h4');
        title.textContent = 'Query Parameters';
        paramGroup.appendChild(title);

        data.params.forEach(param => {
            const paramItem = document.createElement('div');
            paramItem.classList.add('param-item');

            const paramInfo = document.createElement('div');
            paramInfo.classList.add('param-info');

            const nameSpan = document.createElement('span');
            nameSpan.classList.add('param-name');
            nameSpan.textContent = param.name;

            const typeSpan = document.createElement('span');
            typeSpan.classList.add('param-type');
            typeSpan.textContent = param.type;

            const requiredSpan = document.createElement('span');
            requiredSpan.classList.add('param-required');
            requiredSpan.textContent = param.required ? 'required' : 'optional';

            paramInfo.appendChild(nameSpan);
            paramInfo.appendChild(typeSpan);
            paramInfo.appendChild(requiredSpan);

            const input = document.createElement('input');
            input.type = 'text';
            input.classList.add('param-input');
            input.placeholder = param.description || '';

            paramItem.appendChild(paramInfo);
            paramItem.appendChild(input);

            paramGroup.appendChild(paramItem);
        });

        paramsTab.appendChild(paramGroup);
    } else {
        paramsTab.textContent = 'No parameters for this endpoint.';
    }

    // Update response example
    const responseCode = apiDoc.querySelector('.code-block code');
    responseCode.textContent = data.responseExample;
    Prism.highlightElement(responseCode);

    // Reset to params tab
    tabButtons.forEach(b => b.classList.remove('active'));
    tabButtons[0].classList.add('active');
    apiDoc.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    document.getElementById('params-tab').classList.add('active');
}

updateAPIDocumentation();

function testAPI() {
    alert('Testing API feature is under development.');
}

function generateCode() {
    alert('Code generation feature is coming soon.');
}
