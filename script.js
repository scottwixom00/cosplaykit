let currentMode = "beginner";
let currentBuild = null;

const projects = {
  armor: {
    title: "Armor Build Kit",
    tag: "Project Kit",
    avoid: [
      "Thin kids craft foam for main armor pieces",
      "Super glue for large EVA foam seams",
      "Rigid primer that cracks when armor bends",
      "Unventilated contact cement use indoors"
    ],
    beginnerMaterials: [
      {
        name: "High-Density EVA Foam Sheets",
        brand: "TNT / SKS Props style foam",
        description: "Good starter foam for armor plates, helmets, bracers, and props.",
        price: 35,
        rating: "4.7 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Use 5–6mm foam for most beginner armor pieces. Avoid thin craft foam for structure.",
        link: "https://www.amazon.com/s?k=high+density+eva+foam+cosplay"
      },
      {
        name: "Hot Glue Gun",
        brand: "Surebonder / Gorilla style",
        description: "Beginner-friendly glue option for simple foam projects.",
        price: 18,
        rating: "4.5 / 5",
        quality: "Easy Starter Pick",
        qualityNote: "Not as clean or strong as contact cement, but easier and safer for beginners.",
        link: "https://www.amazon.com/s?k=hot+glue+gun+cosplay"
      },
      {
        name: "Heat Gun",
        brand: "Wagner / Seekone style",
        description: "Used to shape foam and heat-seal surfaces.",
        price: 25,
        rating: "4.6 / 5",
        quality: "Essential Tool",
        qualityNote: "A basic heat gun is enough for your first builds.",
        link: "https://www.amazon.com/s?k=heat+gun+cosplay+foam"
      }
    ],
    proMaterials: [
      {
        name: "High-Density EVA Foam Sheets",
        brand: "TNT Cosplay Supply / SKS Props",
        description: "Cleaner-cutting foam for armor and professional-looking builds.",
        price: 45,
        rating: "4.8 / 5",
        quality: "Pro Level",
        qualityNote: "Better density means cleaner bevels, better durability, and smoother finished pieces.",
        link: "https://www.amazon.com/s?k=high+density+eva+foam+cosplay"
      },
      {
        name: "Barge Contact Cement",
        brand: "Barge",
        description: "Strong adhesive for attaching EVA foam pieces.",
        price: 18,
        rating: "4.8 / 5",
        quality: "Pro Standard",
        qualityNote: "Very strong bond. Use ventilation and follow safety instructions.",
        link: "https://www.amazon.com/s?k=barge+contact+cement"
      },
      {
        name: "Plasti Dip Spray",
        brand: "Plasti Dip",
        description: "Flexible sealer used before painting EVA foam.",
        price: 16,
        rating: "4.6 / 5",
        quality: "Cosplay Standard",
        qualityNote: "Flexible finish helps prevent paint cracking on wearable armor.",
        link: "https://www.amazon.com/s?k=plasti+dip+spray"
      },
      {
        name: "Worbla Thermoplastic",
        brand: "Worbla",
        description: "Heat-shapeable thermoplastic for detailed armor and props.",
        price: 55,
        rating: "4.7 / 5",
        quality: "Advanced Material",
        qualityNote: "Great for details, but more expensive and harder to use than foam.",
        link: "https://www.amazon.com/s?k=worbla+thermoplastic"
      }
    ]
  },

  wig: {
    title: "Wig Styling Kit",
    tag: "Project Kit",
    avoid: [
      "Thin Halloween costume wigs",
      "Cheap wigs that cannot handle heat",
      "Using normal hairspray for extreme anime spikes",
      "Styling without a wig head"
    ],
    beginnerMaterials: [
      {
        name: "Epic Cosplay Wig",
        brand: "Epic Cosplay Wigs",
        description: "Good-quality cosplay wig option with many colors.",
        price: 35,
        rating: "4.6 / 5",
        quality: "Good Beginner Pick",
        qualityNote: "Better than random costume wigs and easier to style.",
        link: "https://www.epiccosplay.com/"
      },
      {
        name: "Foam Wig Head",
        brand: "Generic",
        description: "Budget wig head for basic styling.",
        price: 8,
        rating: "4.3 / 5",
        quality: "Budget Starter",
        qualityNote: "Good enough for light styling, but less stable than canvas heads.",
        link: "https://www.amazon.com/s?k=foam+wig+head"
      },
      {
        name: "Got2b Glued Freeze Spray",
        brand: "Got2b",
        description: "Strong spray used for cosplay wig styling.",
        price: 9,
        rating: "4.7 / 5",
        quality: "Cosplay Standard",
        qualityNote: "Great for spikes and hold. Use light layers.",
        link: "https://www.amazon.com/s?k=got2b+glued+freeze+spray"
      }
    ],
    proMaterials: [
      {
        name: "Arda Cosplay Wig",
        brand: "Arda Wigs",
        description: "Premium cosplay wig option for heavy styling.",
        price: 45,
        rating: "4.8 / 5",
        quality: "Premium Wig Pick",
        qualityNote: "Better for volume, spikes, and complex anime hair.",
        link: "https://arda-wigs.com/"
      },
      {
        name: "Canvas Wig Head",
        brand: "Generic / Mannequin Head",
        description: "Sturdy head for serious wig cutting and styling.",
        price: 25,
        rating: "4.6 / 5",
        quality: "Pro Styling Tool",
        qualityNote: "More stable than foam heads and better for detailed styling.",
        link: "https://www.amazon.com/s?k=canvas+wig+head"
      },
      {
        name: "Got2b Glued Freeze Spray",
        brand: "Got2b",
        description: "Strong hairspray commonly used for cosplay wig spikes.",
        price: 9,
        rating: "4.7 / 5",
        quality: "Cosplay Standard",
        qualityNote: "Reliable hold for dramatic shapes.",
        link: "https://www.amazon.com/s?k=got2b+glued+freeze+spray"
      }
    ]
  },

  prop: {
    title: "Prop Weapon Kit",
    tag: "Project Kit",
    avoid: [
      "Real metal blades or unsafe convention props",
      "Heavy wood props that are hard to carry",
      "Weak cardboard for long-term builds",
      "Paint without a protective top coat"
    ],
    beginnerMaterials: [
      {
        name: "EVA Foam Sheets",
        brand: "Generic high-density foam",
        description: "Lightweight material for swords, shields, and props.",
        price: 30,
        rating: "4.6 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Foam props are safer and easier to carry.",
        link: "https://www.amazon.com/s?k=eva+foam+sheets+cosplay"
      },
      {
        name: "PVC Pipe",
        brand: "Generic PVC",
        description: "Good for handles, staffs, and support cores.",
        price: 10,
        rating: "4.4 / 5",
        quality: "Budget Core Material",
        qualityNote: "Use PVC as the inner structure, then build foam around it.",
        link: "https://www.amazon.com/s?k=pvc+pipe+for+cosplay+props"
      },
      {
        name: "Acrylic Paint Set",
        brand: "Craft acrylic style",
        description: "Starter paint set for props.",
        price: 15,
        rating: "4.4 / 5",
        quality: "Budget Starter",
        qualityNote: "Fine for beginner props, but pro paints have better coverage.",
        link: "https://www.amazon.com/s?k=acrylic+paint+set"
      }
    ],
    proMaterials: [
      {
        name: "Foam Clay",
        brand: "Sculpting Foam Clay",
        description: "Used for raised details, texture, seams, and organic shapes.",
        price: 15,
        rating: "4.6 / 5",
        quality: "Great Detail Material",
        qualityNote: "Useful for decorative parts that are hard to cut from flat foam.",
        link: "https://www.amazon.com/s?k=foam+clay+cosplay"
      },
      {
        name: "Vallejo Acrylic Paint Set",
        brand: "Vallejo",
        description: "Quality acrylic paints for props and details.",
        price: 32,
        rating: "4.8 / 5",
        quality: "High Quality Paint",
        qualityNote: "Better pigmentation than cheap craft paint.",
        link: "https://www.amazon.com/s?k=vallejo+acrylic+paint+set"
      },
      {
        name: "Matte Spray Varnish",
        brand: "Krylon / Vallejo / Rust-Oleum style",
        description: "Protective finish after painting props.",
        price: 12,
        rating: "4.5 / 5",
        quality: "Finishing Essential",
        qualityNote: "Helps protect paint from rubbing off during conventions.",
        link: "https://www.amazon.com/s?k=matte+spray+varnish"
      }
    ]
  },
  fabric: {
    title: "Fabric Outfit Kit",
    tag: "Project Kit",
    avoid: [
      "Super shiny Halloween-style fabric",
      "Bad-fitting pre-made costumes",
      "Heavy material that restricts movement",
      "Cheap fabric that tears easily"
    ],
    beginnerMaterials: [
      {
        name: "Stretch Cotton Blend",
        brand: "Generic fabric store",
        description: "Easy-to-sew material for cosplay outfits.",
        price: 20,
        rating: "4.3 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Comfortable and easy to work with for first outfits.",
        link: "https://www.amazon.com/s?k=stretch+cotton+fabric"
      },
      {
        name: "Basic Sewing Kit",
        brand: "Generic",
        description: "Starter kit with needles, thread, and scissors.",
        price: 15,
        rating: "4.2 / 5",
        quality: "Essential Starter",
        qualityNote: "Perfect for simple costume repairs and beginner sewing.",
        link: "https://www.amazon.com/s?k=beginner+sewing+kit"
      }
    ],
    proMaterials: [
      {
        name: "Quality Stretch Fabric",
        brand: "Spandex blend",
        description: "Higher-end fabric for fitted costume pieces.",
        price: 35,
        rating: "4.7 / 5",
        quality: "Pro Level",
        qualityNote: "Better stretch and drape for more accurate builds.",
        link: "https://www.amazon.com/s?k=quality+stretch+fabric"
      },
      {
        name: "Costume Lining Fabric",
        brand: "Lightweight lining",
        description: "Used to finish seams and improve comfort.",
        price: 18,
        rating: "4.5 / 5",
        quality: "Professional Finish",
        qualityNote: "Adds polish and prevents scratchy seams.",
        link: "https://www.amazon.com/s?k=lining+fabric"
      }
    ]
  },
  makeup: {
    title: "Makeup Look Kit",
    tag: "Project Kit",
    avoid: [
      "Cheap face paint that smudges easily",
      "Products that irritate sensitive skin",
      "Skipping primer before body paint",
      "Skipping sealant for long wear"
    ],
    beginnerMaterials: [
      {
        name: "Basic Face Paint Set",
        brand: "Costume Makeup",
        description: "Beginner-friendly face paints for cosplay.",
        price: 20,
        rating: "4.4 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Easy to use and safe for short wear.",
        link: "https://www.amazon.com/s?k=beginner+face+paint+set"
      },
      {
        name: "Makeup Brushes",
        brand: "Starter brush set",
        description: "Basic brushes for blending and details.",
        price: 15,
        rating: "4.3 / 5",
        quality: "Essential Starter",
        qualityNote: "Good enough for costume makeup and small details.",
        link: "https://www.amazon.com/s?k=makeup+brush+set"
      }
    ],
    proMaterials: [
      {
        name: "Cosplay Airbrush Kit",
        brand: "Beginner-Compatible",
        description: "Airbrush set for smooth character makeup.",
        price: 55,
        rating: "4.6 / 5",
        quality: "Pro Technique",
        qualityNote: "Gives a polished finish for high-detail looks.",
        link: "https://www.amazon.com/s?k=cosplay+airbrush+kit"
      },
      {
        name: "Longwear Setting Spray",
        brand: "Cosmetic brand",
        description: "Helps keep performance makeup in place.",
        price: 18,
        rating: "4.7 / 5",
        quality: "Poof-Proof Finish",
        qualityNote: "Great for conventions and long wear.",
        link: "https://www.amazon.com/s?k=setting+spray"
      }
    ]
  }
};

const characters = {
  gojo: {
    title: "Gojo Character Build",
    tag: "Character Build",
    avoid: [
      "Thin white party wigs",
      "Flat black shirts with no collar structure",
      "Blindfolds that are uncomfortable or impossible to see through"
    ],
    beginnerMaterials: [
      {
        name: "White Cosplay Wig",
        brand: "Epic Cosplay style",
        description: "White wig for Gojo's signature hair.",
        price: 35,
        rating: "4.6 / 5",
        quality: "Good Beginner Pick",
        qualityNote: "Choose a thick cosplay wig, not a thin costume wig.",
        link: "https://www.amazon.com/s?k=white+cosplay+wig"
      },
      {
        name: "Black Blindfold",
        brand: "Generic",
        description: "Simple accessory for the Gojo look.",
        price: 8,
        rating: "4.3 / 5",
        quality: "Budget Friendly",
        qualityNote: "Comfort matters more than brand here.",
        link: "https://www.amazon.com/s?k=black+blindfold+cosplay"
      },
      {
        name: "Black High Collar Jacket",
        brand: "Generic cosplay jacket",
        description: "Main outfit piece for the character silhouette.",
        price: 45,
        rating: "4.4 / 5",
        quality: "Mid Range",
        qualityNote: "Look for collar structure. Cheap thin fabric will look flat.",
        link: "https://www.amazon.com/s?k=black+high+collar+cosplay+jacket"
      }
    ],
    proMaterials: [
      {
        name: "Premium White Cosplay Wig",
        brand: "Arda / Epic Cosplay Wigs",
        description: "Higher-quality wig for styling Gojo's hair.",
        price: 45,
        rating: "4.8 / 5",
        quality: "Premium Pick",
        qualityNote: "Better fiber density gives more volume and a cleaner anime shape.",
        link: "https://arda-wigs.com/"
      },
      {
        name: "Structured High Collar Jacket",
        brand: "Cosplay specialty seller",
        description: "Better silhouette for Gojo's uniform.",
        price: 70,
        rating: "4.5 / 5",
        quality: "Better Visual Accuracy",
        qualityNote: "The collar shape is what makes the outfit recognizable.",
        link: "https://www.amazon.com/s?k=gojo+cosplay+jacket"
      }
    ]
  },

  spiderman: {
    title: "Spider-Man Character Build",
    tag: "Character Build",
    avoid: [
      "Loose fabric with no stretch",
      "Masks with poor visibility",
      "Cheap printed suits with weak seams",
      "Props or lenses that block vision"
    ],
    beginnerMaterials: [
      {
        name: "Pre-Made Spider Suit",
        brand: "Generic cosplay suit",
        description: "Simple starter option for the full look.",
        price: 65,
        rating: "4.3 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Best starter route if you are not ready to sew a full suit.",
        link: "https://www.amazon.com/s?k=spiderman+cosplay+suit"
      },
      {
        name: "White Mesh Lenses",
        brand: "Generic cosplay lenses",
        description: "Used for mask eyes.",
        price: 12,
        rating: "4.4 / 5",
        quality: "Essential Detail",
        qualityNote: "Make sure you can still see well.",
        link: "https://www.amazon.com/s?k=spiderman+mesh+lenses"
      }
    ],
    proMaterials: [
      {
        name: "4-Way Stretch Spandex",
        brand: "Generic stretch fabric",
        description: "Main fabric type for a fitted superhero suit.",
        price: 50,
        rating: "4.6 / 5",
        quality: "Best Fabric Type",
        qualityNote: "Use 4-way stretch so the suit moves with your body.",
        link: "https://www.amazon.com/s?k=4+way+stretch+spandex+fabric+red+blue"
      },
      {
        name: "Spider-Man Face Shell",
        brand: "Generic cosplay face shell",
        description: "Gives the mask a cleaner superhero shape.",
        price: 35,
        rating: "4.5 / 5",
        quality: "Big Visual Upgrade",
        qualityNote: "Makes the mask look more professional than fabric alone.",
        link: "https://www.amazon.com/s?k=spiderman+face+shell"
      }
    ]
  },

  tanjiro: {
    title: "Tanjiro Character Build",
    tag: "Character Build",
    avoid: [
      "Super shiny Halloween-style fabric",
      "Plastic swords that violate convention rules",
      "Thin robes that wrinkle badly"
    ],
    beginnerMaterials: [
      {
        name: "Green Checkered Haori",
        brand: "Generic cosplay haori",
        description: "Tanjiro's recognizable outer robe.",
        price: 35,
        rating: "4.4 / 5",
        quality: "Key Visual Piece",
        qualityNote: "Pattern accuracy matters most here.",
        link: "https://www.amazon.com/s?k=tanjiro+haori"
      },
      {
        name: "Black Cosplay Uniform",
        brand: "Generic anime uniform",
        description: "Base outfit under the haori.",
        price: 40,
        rating: "4.3 / 5",
        quality: "Mid Range",
        qualityNote: "Choose a structured uniform, not a thin costume.",
        link: "https://www.amazon.com/s?k=black+anime+cosplay+uniform"
      }
    ],
    proMaterials: [
      {
        name: "Higher Quality Tanjiro Cosplay Set",
        brand: "Cosplay specialty seller",
        description: "More complete version with robe, uniform, belt, and accessories.",
        price: 90,
        rating: "4.5 / 5",
        quality: "Better Full Build",
        qualityNote: "Better if you want the outfit to look convention-ready.",
        link: "https://www.amazon.com/s?k=tanjiro+cosplay+set"
      },
      {
        name: "Foam Prop Katana",
        brand: "Convention-safe prop",
        description: "Safer prop sword for photos and conventions.",
        price: 25,
        rating: "4.4 / 5",
        quality: "Convention Safer",
        qualityNote: "Always check convention prop rules before bringing it.",
        link: "https://www.amazon.com/s?k=foam+anime+katana+cosplay"
      }
    ]
  },

  sukuna: {
    title: "Sukuna Character Build",
    tag: "Character Build",
    avoid: [
      "Cheap temporary tattoos that smear easily",
      "Thin robes with poor fit",
      "Props that violate convention weapon rules"
    ],
    beginnerMaterials: [
      {
        name: "Sukuna Temporary Tattoos",
        brand: "Generic cosplay tattoos",
        description: "Face and body markings for the Sukuna look.",
        price: 12,
        rating: "4.3 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Easy way to get the character details without makeup skill.",
        link: "https://www.amazon.com/s?k=sukuna+temporary+tattoos"
      },

      {
        name: "White Kimono Robe",
        brand: "Generic cosplay robe",
        description: "Simple robe base for Sukuna's outfit.",
        price: 35,
        rating: "4.2 / 5",
        quality: "Budget Starter",
        qualityNote: "Choose a thicker fabric so it does not look like sleepwear.",
        link: "https://www.amazon.com/s?k=sukuna+cosplay+robe"
      }
    ],
    proMaterials: [
      {
        name: "Sukuna Full Cosplay Set",
        brand: "Cosplay specialty seller",
        description: "Complete outfit with robe, belt, and markings.",
        price: 85,
        rating: "4.5 / 5",
        quality: "Convention Ready",
        qualityNote: "Better option if you want the outfit to look finished.",
        link: "https://www.amazon.com/s?k=sukuna+cosplay+costume"
      },
      {
        name: "Body Paint Kit",
        brand: "Mehron / Snazaroo style",
        description: "Used to create cleaner Sukuna markings.",
        price: 25,
        rating: "4.6 / 5",
        quality: "Better Detail",
        qualityNote: "Looks cleaner than cheap temporary tattoos when applied well.",
        link: "https://www.amazon.com/s?k=cosplay+body+paint+kit"
      }
    ]
  },

  maki: {
    title: "Maki Character Build",
    tag: "Character Build",
    avoid: [
      "Real weapons",
      "Poorly fitted glasses",
      "Thin school uniform fabric"
    ],
    beginnerMaterials: [
      {
        name: "Round Cosplay Glasses",
        brand: "Generic cosplay glasses",
        description: "Key accessory for Maki's look.",
        price: 10,
        rating: "4.4 / 5",
        quality: "Essential Detail",
        qualityNote: "Small accessory that makes the character recognizable.",
        link: "https://www.amazon.com/s?k=maki+cosplay+glasses"
      },
      {
        name: "Dark School Uniform",
        brand: "Generic anime uniform",
        description: "Base outfit for the character.",
        price: 45,
        rating: "4.3 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Look for a structured uniform instead of thin costume fabric.",
        link: "https://www.amazon.com/s?k=maki+cosplay+costume"
      }
    ],
    proMaterials: [
      {
        name: "Higher Quality Maki Cosplay Set",
        brand: "Cosplay specialty seller",
        description: "More accurate uniform and accessories.",
        price: 90,
        rating: "4.5 / 5",
        quality: "Better Accuracy",
        qualityNote: "Better fit and details help the cosplay look less generic.",
        link: "https://www.amazon.com/s?k=maki+cosplay+set"
      },
      {
        name: "Foam Staff Prop",
        brand: "Convention-safe prop",
        description: "Safer prop option for photos and conventions.",
        price: 30,
        rating: "4.4 / 5",
        quality: "Convention Safer",
        qualityNote: "Foam props are safer and usually easier to carry.",
        link: "https://www.amazon.com/s?k=foam+staff+cosplay+prop"
      }
    ]
  },

  batman: {
    title: "Batman Character Build",
    tag: "Character Build",
    avoid: [
      "Cheap plastic masks with poor visibility",
      "Heavy armor that limits movement",
      "Capes that drag on the ground"
    ],
    beginnerMaterials: [
      {
        name: "Batman Cowl Mask",
        brand: "Generic cosplay mask",
        description: "Starter mask for the Batman silhouette.",
        price: 25,
        rating: "4.3 / 5",
        quality: "Budget Starter",
        qualityNote: "Make sure it fits well and allows good visibility.",
        link: "https://www.amazon.com/s?k=batman+cowl+cosplay"
      },
      {
        name: "Black Cape",
        brand: "Generic costume cape",
        description: "Simple cape for the full look.",
        price: 20,
        rating: "4.2 / 5",
        quality: "Beginner Friendly",
        qualityNote: "Choose the right length so it does not drag.",
        link: "https://www.amazon.com/s?k=black+cosplay+cape"
      }
    ],
    proMaterials: [
      {
        name: "EVA Foam Armor Sheets",
        brand: "High-density EVA foam",
        description: "Used to build chest armor, gauntlets, and details.",
        price: 45,
        rating: "4.7 / 5",
        quality: "Pro Build Material",
        qualityNote: "Foam armor is lighter and safer than rigid plastic.",
        link: "https://www.amazon.com/s?k=eva+foam+armor+cosplay"
      },
      {
        name: "Utility Belt Kit",
        brand: "Cosplay accessory seller",
        description: "Adds a recognizable Batman detail.",
        price: 35,
        rating: "4.4 / 5",
        quality: "Visual Upgrade",
        qualityNote: "The belt helps break up the black outfit and adds accuracy.",
        link: "https://www.amazon.com/s?k=batman+utility+belt+cosplay"
      }
    ]
  }
};

function setMode(mode) {
  currentMode = mode;

  document.getElementById("beginnerBtn").classList.remove("active");
  document.getElementById("proBtn").classList.remove("active");

  if (mode === "beginner") {
    document.getElementById("beginnerBtn").classList.add("active");
    document.getElementById("mode-description").textContent =
      "Beginner Mode shows safer, easier, more affordable options.";
  } else {
    document.getElementById("proBtn").classList.add("active");
    document.getElementById("mode-description").textContent =
      "Pro Mode shows higher-quality materials for cleaner, more advanced builds.";
  }

  if (currentBuild) {
    displayBuild(currentBuild);
  }
};

function getMaterials(build) {
  if (currentMode === "beginner") {
    return build.beginnerMaterials;
  }

  return build.proMaterials;
}

function displayBuild(build) {
  currentBuild = build;

  const titleElement = document.getElementById("project-title");
  const materialsList = document.getElementById("materials-list");
  const totalCost = document.getElementById("total-cost");
  const avoidSection = document.getElementById("avoid-section");

  titleElement.textContent = build.title;
  materialsList.innerHTML = "";
  avoidSection.innerHTML = "";

  const materials = getMaterials(build);

  let total = 0;

  materials.forEach(function(material) {
    total += material.price;

    const card = document.createElement("div");
    card.className = "material-card";

    card.innerHTML = `
      <span class="tag">${build.tag} • ${currentMode.toUpperCase()}</span>
      <h3>${material.name}</h3>
      <p><strong>Brand/Supplier:</strong> ${material.brand}</p>
      <p>${material.description}</p>
      <p class="rating">⭐ ${material.rating}</p>
      <p><strong>Quality:</strong> ${material.quality}</p>
      <p><strong>Why recommended:</strong> ${material.qualityNote}</p>
      <p><strong>Estimated Price:</strong> $${material.price}</p>
      <a href="${material.link}" target="_blank">Shop Item</a>
    `;

    materialsList.appendChild(card);
  });

  totalCost.textContent = `Estimated Build Cost: $${total}`;

  avoidSection.innerHTML = `
    <div class="avoid-box">
      <h3>❌ Avoid These</h3>
      <ul>
        ${build.avoid.map(item => `<li>${item}</li>`).join("")}
      </ul>
    </div>
  `;
}

function showMissingBuild(message) {
  const titleElement = document.getElementById("project-title");
  const materialsList = document.getElementById("materials-list");
  const totalCost = document.getElementById("total-cost");
  const avoidSection = document.getElementById("avoid-section");

  titleElement.textContent = message;
  materialsList.innerHTML = "";
  totalCost.textContent = "";
  avoidSection.innerHTML = "";
}

function showProject(projectKey) {
  const build = projects[projectKey];
  if (!build) {
    showMissingBuild(`Project build "${projectKey}" not found.`);
    return;
  }
  displayBuild(build);
}

function showCharacter(characterKey) {
  const build = characters[characterKey];
  if (!build) {
    showMissingBuild(`Character build "${characterKey}" not found.`);
    return;
  }
  displayBuild(build);
}

function searchItems() {
  const searchText = document.getElementById("searchInput").value.toLowerCase();
  const materialsList = document.getElementById("materials-list");
  const titleElement = document.getElementById("project-title");
  const totalCost = document.getElementById("total-cost");
  const avoidSection = document.getElementById("avoid-section");

  materialsList.innerHTML = "";
  totalCost.textContent = "";
  avoidSection.innerHTML = "";
  currentBuild = null;

  if (searchText === "") {
    titleElement.textContent = "Choose a project or character build";
    return;
  }

  titleElement.textContent = `Search Results for "${searchText}"`;

  const allBuilds = [...Object.values(projects), ...Object.values(characters)];

  let resultsFound = false;

  allBuilds.forEach(function(build) {
    const materials = getMaterials(build);

    materials.forEach(function(material) {
      const combinedText = `
        ${build.title}
        ${build.tag}
        ${material.name}
        ${material.brand}
        ${material.description}
        ${material.quality}
        ${material.qualityNote}
      `.toLowerCase();

      if (combinedText.includes(searchText)) {
        resultsFound = true;

        const card = document.createElement("div");
        card.className = "material-card";

        card.innerHTML = `
          <span class="tag">${build.title} • ${currentMode.toUpperCase()}</span>
          <h3>${material.name}</h3>
          <p><strong>Brand/Supplier:</strong> ${material.brand}</p>
          <p>${material.description}</p>
          <p class="rating">⭐ ${material.rating}</p>
          <p><strong>Quality:</strong> ${material.quality}</p>
          <p><strong>Why recommended:</strong> ${material.qualityNote}</p>
          <p><strong>Estimated Price:</strong> $${material.price}</p>
          <a href="${material.link}" target="_blank">Shop Item</a>
        `;

        materialsList.appendChild(card);
      }
    });
  });

  if (!resultsFound) {
    materialsList.innerHTML = `
      <div class="material-card">
        <h3>No results found</h3>
        <p>Try searching: foam, wig, armor, Gojo, fabric, makeup, paint, glue, Worbla, or Plasti Dip.</p>
      </div>
    `;
  }
}