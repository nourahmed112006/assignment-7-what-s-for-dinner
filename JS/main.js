var recipes = [
    {
        name: "Thai Green Curry",
        description: "Vibrant and aromatic curry with vegetables and coconut milk",
        badge1: "Intermediate",
        badge2: "Asian"
    },
    {
        name: "Mediterranean Quinoa Bowl",
        description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        badge1: "Easy",
        badge2: "Mediterranean"
    },
    {
        name: "French Onion Soup",
        description: "Rich beef broth with caramelized onions and melted cheese",
        badge1: "Intermediate",
        badge2: "Mediterranean"
    }
]



var sectionRight = document.getElementById("content")


function clickButton() {
    var randomIndex = Math.floor(Math.random() * recipes.length)
    sectionRight.innerHTML = `
        <div class="d-flex gap-3 mb-3">
                    <span class="badge rounded-pill fw-semibold px-3 special2">${recipes[randomIndex].badge1}</span>
                    <span class="badge rounded-pill fw-semibold px-3 special3">${recipes[randomIndex].badge2}</span>
                </div>
                <div class="d-flex justify-content-between align-items-center my-1">
                    <div>
                        <h1 class="fw-bold">${recipes[randomIndex].name}</h1>
                        <p class="text-muted">${recipes[randomIndex].description}</p>
                    </div>
                    <div class="d-flex gap-3">
                        <div class="d-flex special4 justify-content-center align-items-center fs-6 p-3 rounded-4">
                            <i class="fa-sharp fa-solid fa-bookmark"></i>
                        </div>
                        <div class="d-flex special4 justify-content-center align-items-center fs-6 p-3 rounded-4">
                            <i class="fa-solid fa-share-nodes"></i>
                        </div>
                    </div>
                </div>
                <section>
                    <ul class="nav nav-pills mb-3 d-flex justify-content-between" id="pills-tab" role="tablist">
                        <li class="nav-item" role="presentation">
                            <button class="nav-link active" id="pills-home-tab" data-bs-toggle="pill"
                                data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home"
                                aria-selected="true">
                                <i class="fa-solid fa-list-check"></i>
                                Ingredients
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="pills-profile-tab" data-bs-toggle="pill"
                                data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile"
                                aria-selected="false">
                                <i class="fa-solid fa-book"></i>
                                Instructions
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="pills-contact-tab" data-bs-toggle="pill"
                                data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact"
                                aria-selected="false">
                                <i class="fa-solid fa-chart-pie"></i>
                                Nutrition
                            </button>
                        </li>
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="pills-contact-tab" data-bs-toggle="pill"
                                data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact"
                                aria-selected="false">
                                <i class="fa-solid fa-lightbulb"></i>
                                Chef's Tips
                            </button>
                        </li>
                    </ul>
                    <div class="tab-content" id="pills-tabContent">
                        <div class="tab-pane fade show active" id="pills-home" role="tabpanel"
                            aria-labelledby="pills-home-tab" tabindex="0">
                            <ol class="px-5 py-2 rounded-4">
                                <li>500g ground beef (80/20)</li>
                                <li>4 burger buns</li>
                                <li>4 slices cheddar cheese</li>
                                <li>Lettuce leaves</li>
                                <li>Tomato slices</li>
                                <li>Red onion, sliced</li>
                                <li>Pickles</li>
                                <li>Burger sauce or condiments</li>
                            </ol>
                        </div>
                        <div class="tab-pane fade" id="pills-profile" role="tabpanel"
                            aria-labelledby="pills-profile-tab" tabindex="0">...</div>
                        <div class="tab-pane fade" id="pills-contact" role="tabpanel"
                            aria-labelledby="pills-contact-tab" tabindex="0">...</div>
                    </div>
                </section>
    `
}