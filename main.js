let cards = document.getElementById('cards')
function data() {
    cards.innerHTML = ''
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => {
            data.map(item => {
                cards.innerHTML += `
                <div class="card">
                        <div class="card-top">
                            <div class="avatar">#${item.id}</div>
                        </div>
                        <h2 class="name">${item.name}</h2>
                        <p class="username">@${item.username}</p>
                        <div class="info">
                            <p><strong>Email:</strong> ${item.email}</p>
                            <p><strong>Phone:</strong> ${item.phone}</p>
                            <p><strong>Website:</strong> ${item.website}</p>
                            <p><strong>City:</strong> ${item.address.city}</p>
                            <p><strong>Company:</strong> ${item.company.name}</p>
                        </div>
                </div>
                `

            })
        })
}