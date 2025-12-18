const recipes = [
  {
    id: 0,
    title: "BBQ Pulled Pork",
    subtitle: "Slow-cooked tender pork in smoky barbecue sauce",
    rating: 4.7,
    reviews: 412,
    image: "images/rigel-food-sec-2-img3-200x200.jpg",
    prepTime: "15 min",
    cookTime: "240 min",
    servings: "4 people",
    warning: "Extended Preparation Time – More than 45 minutes.",
    tag1: "Easy",
    tag2: "American",
    tabs: {
      ingredients: [
        "1 kg pork shoulder",
        "1 cup BBQ sauce",
        "1/2 cup apple cider vinegar",
        "2 tbsp brown sugar",
        "1 tbsp paprika",
        "1 tbsp garlic powder",
        "Burger buns",
        "Coleslaw for serving",
      ],

      instructions: [
        "Preheat oven to 150°C.",
        "Season pork with spices.",
        "Cover tightly with foil.",
        "Slow cook for 4 hours.",
        "Shred meat and add sauce.",
        "Serve with buns and coleslaw.",
      ],

      nutrition: ["520", "32g", "35g", "24g"],

      tips: [
        "Marinate overnight for better flavor.",
        "Use leftovers in tacos.",
        "Add stock if it becomes dry.",
      ],
    },
  },

  {
    id: 1,
    title: "Chicken Alfredo",
    subtitle: "Creamy white sauce pasta with chicken",
    rating: 4.9,
    reviews: 980,
    image: "images/salad-3.jpg",
    prepTime: "20 min",
    cookTime: "25 min",
    servings: "3 people",
    warning: "Quick meal under 45 minutes.",
    tag1: "Intermediate",
    tag2: "American",
    tabs: {
      ingredients: [
        "300g fettuccine",
        "2 chicken breasts",
        "2 tbsp butter",
        "1 cup heavy cream",
        "1/2 cup parmesan",
        "2 garlic cloves",
      ],

      instructions: [
        "Cook pasta until al dente.",
        "Sauté garlic in butter.",
        "Add chicken and cook well.",
        "Add cream and cheese.",
        "Mix with pasta and serve.",
      ],

      nutrition: ["650", "36g", "55g", "30g"],

      tips: ["Use fresh parmesan.", "Add mushrooms for extra taste."],
    },
  },

  {
    id: 2,
    title: "Beef Burger",
    subtitle: "Juicy grilled beef burger",
    rating: 4.8,
    reviews: 700,
    image: "images/seafood-5.jpg",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "2 people",
    warning: "Best served hot.",
    tag1: "Easy",
    tag2: "American",
    tabs: {
      ingredients: [
        "500g minced beef",
        "Burger buns",
        "Cheese slices",
        "Lettuce & tomato",
        "Salt & pepper",
      ],

      instructions: [
        "Form beef patties.",
        "Season with salt & pepper.",
        "Grill for 4 minutes each side.",
        "Assemble burger and serve.",
      ],

      nutrition: ["580", "34g", "40g"],

      tips: [
        "Do not press burger while grilling.",
        "Let meat rest before serving.",
      ],
    },
  },

  {
    id: 3,
    title: "Vegan Buddha Bowl",
    subtitle: "Healthy vegan mixed bowl",
    rating: 4.6,
    reviews: 540,
    image: "images/seafood-5.jpg",
    prepTime: "25 min",
    cookTime: "20 min",
    servings: "2 people",
    warning: "Healthy high-fiber meal.",
    tag1: "Intermediate",
    tag2: "Italian",
    tabs: {
      ingredients: [
        "Quinoa",
        "Chickpeas",
        "Avocado",
        "Sweet potato",
        "Red cabbage",
        "Tahini sauce",
      ],

      instructions: [
        "Cook quinoa.",
        "Roast sweet potatoes.",
        "Assemble all items in bowl.",
        "Add sauce and serve.",
      ],

      nutrition: ["480", "18g", "20g"],

      tips: ["Add seeds for crunch.", "Serve warm or cold."],
    },
  },

  {
    id: 4,
    title: "Grilled Salmon",
    subtitle: "Fresh salmon with lemon butter",
    rating: 4.9,
    reviews: 880,
    image: "images/dina-seafood-7.jpg",
    prepTime: "10 min",
    cookTime: "12 min",
    servings: "2 people",
    warning: "Do not overcook.",
    tag1: "Easy",
    tag2: "Asian",
    tabs: {
      ingredients: [
        "2 salmon fillets",
        "Lemon",
        "Butter",
        "Garlic",
        "Salt & pepper",
      ],

      instructions: [
        "Season salmon.",
        "Grill 5–6 minutes each side.",
        "Add lemon butter on top.",
      ],

      nutrition: ["420", "40g", "100g"],

      tips: ["Use fresh salmon only.", "Serve with vegetables."],
    },
  },
];

function recipe() {
  for (var i = 0; i < recipes.length; i++) {
    var r = Math.floor(Math.random() * recipes.length);
    var item = recipes[r];
    document.getElementById("content").innerHTML = `
      <!-- LEFT IMAGE -->
      <div class="col-lg-4 position-relative">
        <div class="recipe-img-wrapper h-100 object-fit-contain">
          <img src="${item.image}" class="w-100 rounded-5 rounded-end-0" alt="">
        </div>
         <div class="rating-badge position-absolute">
           <i class="fa-solid fa-star" style="color: #FFD43B;"></i> ${item.rating} <span class="text-muted">(${item.reviews} reviews)</span>
          </div>
          <div class="bg position-absolute ms-lg-5 d-flex gap-3 justify-content-center">
<div class="d-flex flex-column align-items-center">
    <span>
        <i class="fa-solid fa-clock-rotate-left" style="color: #fa1900;"></i>
    </span>
    <p>Prep Time</p>
    <h3 class="fw-bold fs-6">${item.prepTime}</h3>
</div> 
<div class="d-flex flex-column align-items-center">
    <span>
<i class="fa-solid fa-fire-burner" style="color: #fa1900;"></i>    </span>
    <p>Cook Time</p>
    <h3 class="fw-bold fs-6">${item.cookTime}</h3>
</div>     
<div class="d-flex flex-column align-items-center">
    <span>
<i class="fa-solid fa-users" style="color: #124caf;"></i>    </span>
    <p>Servings</p>
    <h3 class="fw-bold fs-6">${item.servings}</h3>
</div>            
  </div>
      </div>

      <!-- RIGHT CONTENT -->
      <div class="col-lg-8 ">
  <div class="d-flex gap-2 mt-3">
            <span class="badge badge-green">${item.tag1}</span>
            <span class="badge badge-custom">${item.tag2}</span>
          </div>
        <!-- Rating + bookmark -->
        <div class="d-flex justify-content-between align-items-center">
                      <div class="recipe-title">${item.title}</div>

          <div>
            <button class="btn btn-sm change" style="background:#ffe9d6;color:#ff7b2f;">
            <i class="fa-solid fa-bookmark"></i>
          </button>
           <button class="btn btn-sm change" style="background:#ffe9d6;color:#ff7b2f;">
            <i class="fa-solid fa-share-nodes"></i>
          </button>
          </div>
        </div>

        <!-- Title -->
        <div class="mt-3">
          <div class="recipe-desc">${item.subtitle}</div>

        
        </div>

      
<div class="container mt-5">
<div>

<!-- Header Alert -->
<div class="alert fw-bold d-flex align-items-center gap-2 lh-1">
    <span><i class="fa-solid fa-triangle-exclamation" style="color: #ec1822;"></i></span>
    <div>
 <p class="brown"> ${item.warning}</p>
    </div>
   
</div>

<!-- Tabs -->
<ul class="nav nav-tabs mb-4">
  <li class="nav-item">
    <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ingredients"><i class="fa-solid fa-list-check"></i>Ingredients</button>
  </li>
  <li class="nav-item">
    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructions"><i class="fa-solid fa-book-open"></i>Instructions</button>
  </li>
  <li class="nav-item">
    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutrition"><i class="fa-solid fa-chart-pie"></i>Nutrition</button>
  </li>
  <li class="nav-item">
    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips"><i class="fa-solid fa-lightbulb"></i>Chef's Tips</button>
  </li>
</ul>

<div class="tab-content">

<!-- Ingredients -->
<div class="tab-pane fade show active color" id="ingredients">
    <p class="d-flex"><span class="step">1</span>${item.tabs.ingredients[0]}</p>
    <p class="d-flex"><span class="step">2</span> ${item.tabs.ingredients[1]}</p>
    <p class="d-flex"><span class="step">3</span> ${item.tabs.ingredients[2]}</p>
    <p class="d-flex"><span class="step">4</span> 2 carrots, julienned</p>
    <p class="d-flex"><span class="step">5</span> 2 tablespoons oyster sauce</p>
    <p class="d-flex"><span class="step">6</span> ${item.tabs.ingredients[4]}</p>
    <p class="d-flex"><span class="step">7</span> Burger buns</p>
    <p class="d-flex"><span class="step">8</span> ${item.tabs.ingredients[3]}</p>
</div>

<!-- Instructions -->
<div class="tab-pane fade" id="instructions">
    <p class="d-flex"><span class="step1">1</span> ${item.tabs.instructions[0]}</p>
    <p class="d-flex"><span class="step1">2</span> ${item.tabs.instructions[1]}</p>
    <p class="d-flex"><span class="step1">3</span> ${item.tabs.instructions[2]}</p>
    <p class="d-flex"><span class="step1">4</span> Remove pork and shred with two forks. Discard excess fat.</p>
    <p class="d-flex"><span class="step1">5</span> Return shredded pork to slow cooker, mix with BBQ sauce.</p>
        <p class="d-flex"><span class="step1">6</span> Serve on toasted buns with coleslaw on top.</p>
</div>

<!-- Nutrition -->
<div class="tab-pane fade" id="nutrition">
<div class="row">
    <div class="col-md-6">
 <div class="nutri-box"><div class="d-flex align-items-center"><span class="step2"><i class="fa-solid fa-fire" style="color: rgb(245,74,0);"></i></span>Calories</div> <span> ${item.tabs.nutrition[0]}</span></div>
    <div class="nutri-box"><div class="d-flex"><span class="step3"><i class="fa-solid fa-wheat-awn" style="color: #d18b08;"></i></span>Carbohydrates</div> <span> ${item.tabs.nutrition[1]}</span></div>
    <div class="nutri-box"><div class="d-flex"><span class="step4"><i class="fa-solid fa-seedling" style="color: #16ae4f;"></i></span>Fiber</div> <span> ${item.tabs.nutrition[2]}</span></div>
    </div>
     <div class="col-md-6">
            <div class="nutri-box"><div class="d-flex"><span class="step5"><i class="fa-solid fa-dumbbell" style="color: #155dfc;"></i></span>Protein</div> <span>48 g</span></div>
    <div class="nutri-box"><div class="d-flex"><span class="step6"><i class="fa-solid fa-droplet" style="color: #e7000b;"></i></span>Fat</div> <span>22 g</span></div>
    <div class="nutri-box"><div class="d-flex"><span class="step7"><i class="fa-solid fa-cube" style="color: #e60076;"></i></span>Sodium</div> <span>1180 mg</span></div>
    </div>
    
</div>
    
   </div>
 
    
</div>

<!-- Chef Tips -->
<div class="tab-pane fade" id="tips">
    <p class="color p-3 tab d-flex"><span class="step8"><i class="fa-solid fa-check" style="color: #f0f2f4;"></i></span> ${item.tabs.tips[0]}</p>
    <p class="color p-3 tab d-flex"><span class="step8"><i class="fa-solid fa-check" style="color: #f0f2f4;"></i></span> ${item.tabs.tips[1]}</p>
    <p class="color p-3 tab d-flex"><span class="step8"><i class="fa-solid fa-check" style="color: #f0f2f4;"></i></span> Make your own BBQ sauce for better flavor</p>
    <p class="color p-3 tab d-flex"><span class="step8"><i class="fa-solid fa-check" style="color: #f0f2f4;"></i></span> Leftovers freeze well for up to 3 months</p>
</div>

</div>

</div>
            <button class="btn start-btn my-3 ms-5" onclick="recipe()"><i class="fa-solid fa-rotate"></i> Try Another Recipe</button>

</div>
    `;

    break;
  }
}
