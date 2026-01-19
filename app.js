const search = document.getElementById("search");
const plantList = document.getElementById("plantList");
const content = document.getElementById("content");

plantList.style.display = "none";

const plants = [

/* ================= AYURVEDA ================= */

{
  name: "Tulsi",
  botanical: "Ocimum sanctum",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Tulsi is a sacred medicinal plant native to India. It is widely used in Ayurveda for boosting immunity and improving respiratory health. The plant helps relieve cough, cold, asthma, and bronchitis. Tulsi also reduces stress and balances hormones naturally. It has strong antibacterial and antiviral properties. Regular use improves digestion and metabolism. Tulsi is considered a life-protecting herb in Indian tradition."
},
{
  name: "Ashwagandha",
  botanical: "Withania somnifera",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Ashwagandha is an ancient Indian medicinal root used as a powerful adaptogen. It helps the body manage stress and anxiety effectively. The herb improves physical strength, stamina, and energy levels. It supports brain function and nervous system health. Ashwagandha also improves sleep quality and mental focus. It is beneficial for immunity and hormonal balance. Commonly used in rejuvenation therapies."
},
{
  name: "Neem",
  botanical: "Azadirachta indica",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Neem is native to the Indian subcontinent and known for its strong medicinal value. It acts as a natural blood purifier and detoxifier. Neem is widely used to treat skin disorders like acne, eczema, and infections. The plant has antibacterial, antifungal, and antiviral properties. It supports dental and oral health. Neem also helps regulate blood sugar levels. It strengthens immunity naturally."
},
{
  name: "Amla",
  botanical: "Phyllanthus emblica",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Amla is a rich source of Vitamin C and antioxidants. It enhances immunity and improves digestion. The fruit supports liver function and detoxification. Amla improves eyesight and promotes healthy skin and hair. It slows aging by reducing oxidative stress. It also strengthens heart health. Commonly used in Ayurvedic tonics."
},
{
  name: "Brahmi",
  botanical: "Bacopa monnieri",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Brahmi is a well-known brain tonic in Ayurveda. It enhances memory, learning ability, and concentration. The plant reduces anxiety and mental fatigue. Brahmi improves nervous system functioning. It helps in managing stress-related disorders. Regular use improves cognitive performance. Often used by students and elders."
},
{
  name: "Shatavari",
  botanical: "Asparagus racemosus",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Shatavari is a rejuvenating herb mainly used for women's health. It supports hormonal balance and reproductive health. The plant improves digestion and nutrient absorption. It boosts immunity and vitality. Shatavari also supports lactation in nursing mothers. It has cooling and nourishing properties. Used as a general health tonic."
},
{
  name: "Guduchi (Giloy)",
  botanical: "Tinospora cordifolia",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Guduchi is known as the nectar of life in Ayurveda. It strengthens immunity and fights infections. The herb is effective in fever management and detoxification. It improves digestion and metabolism. Guduchi supports liver health. It balances blood sugar levels. Commonly used in immunity boosters."
},
{
  name: "Haritaki",
  botanical: "Terminalia chebula",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Haritaki is known for its digestive benefits. It relieves constipation and improves bowel movement. The plant detoxifies the digestive tract. It enhances appetite and metabolism. Haritaki also supports respiratory health. It promotes longevity and vitality. Considered one of the most important Ayurvedic herbs."
},
{
  name: "Bael",
  botanical: "Aegle marmelos",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Bael is a traditional medicinal tree native to India. Its fruit improves digestion and gut health. It is effective against diarrhea and dysentery. Bael supports intestinal strength. The leaves are used in traditional remedies. It also improves immunity. Considered sacred in Indian culture."
},
{
  name: "Vasaka",
  botanical: "Justicia adhatoda",
  category: "Ayurveda",
  image: "images/default.jpg",
  details: "Vasaka is widely used for respiratory disorders. It helps treat asthma, cough, and bronchitis. The plant has expectorant properties. It clears mucus from airways. Vasaka reduces inflammation in lungs. It improves breathing efficiency. Used in many herbal syrups."
},

/* ================= UNANI ================= */

{
  name: "Senna",
  botanical: "Cassia angustifolia",
  category: "Unani",
  image: "images/default.jpg",
  details: "Senna is a natural laxative used in Unani medicine. It helps relieve constipation effectively. The plant improves bowel movement. It cleanses the digestive system. Senna is used for short-term detoxification. It should be used under guidance. Commonly prescribed in digestive disorders."
},
{
  name: "Liquorice (Mulethi)",
  botanical: "Glycyrrhiza glabra",
  category: "Unani",
  image: "images/default.jpg",
  details: "Liquorice is used for respiratory and digestive health. It soothes sore throat and cough. The herb helps heal ulcers. It improves digestion and reduces acidity. Liquorice boosts immunity. It also has anti-inflammatory effects. Used widely in Unani medicine."
},
{
  name: "Black Seed (Kalonji)",
  botanical: "Nigella sativa",
  category: "Unani",
  image: "images/default.jpg",
  details: "Black seed is known for its immunity-boosting properties. It improves metabolism and digestion. The seeds support heart health. They reduce inflammation in the body. Black seed improves respiratory health. It is used for general wellness. Mentioned in traditional healing systems."
},
{
  name: "Henna",
  botanical: "Lawsonia inermis",
  category: "Unani",
  image: "images/default.jpg",
  details: "Henna is used for skin and hair care. It has cooling and antiseptic properties. Henna helps heal wounds and burns. It treats fungal infections. The plant strengthens hair roots. It also cools the body. Widely used in traditional medicine."
},
{
  name: "Costus (Qust)",
  botanical: "Saussurea lappa",
  category: "Unani",
  image: "images/default.jpg",
  details: "Costus is used as a digestive stimulant. It improves appetite and digestion. The plant helps respiratory disorders. It supports liver function. Costus reduces inflammation. Used in traditional Unani formulations. Known for its warming effect."
},

/* ================= SIDDHA ================= */

{
  name: "Nilavembu",
  botanical: "Andrographis paniculata",
  category: "Siddha",
  image: "images/default.jpg",
  details: "Nilavembu is widely used in Siddha medicine. It is effective against viral fevers. The plant boosts immunity naturally. It reduces body heat and inflammation. Used in dengue and seasonal fevers. It detoxifies the body. Common in South Indian medicine."
},
{
  name: "Vallarai",
  botanical: "Centella asiatica",
  category: "Siddha",
  image: "images/default.jpg",
  details: "Vallarai is a brain tonic used in Siddha. It improves memory and concentration. The plant reduces mental stress. It supports nervous system health. Vallarai enhances cognitive function. It is beneficial for children and elders. Often consumed as herbal juice."
},
{
  name: "Aloe Vera",
  botanical: "Aloe barbadensis",
  category: "Siddha",
  image: "aloevera.jpg",
  details: "Aloe Vera is used for wound healing and skin care. It improves digestion and gut health. The plant detoxifies the body. Aloe Vera boosts immunity. It cools the body internally. Used in burns and skin problems. Common in Siddha remedies."
},
{
  name: "Adhatoda",
  botanical: "Justicia adhatoda",
  category: "Siddha",
  image: "images/default.jpg",
  details: "Adhatoda is effective in respiratory care. It treats asthma and chronic cough. The plant clears airway mucus. It reduces lung inflammation. Used in herbal syrups. Improves breathing capacity. Important Siddha medicinal plant."
},
{
  name: "Thuthuvalai",
  botanical: "Solanum trilobatum",
  category: "Siddha",
  image: "images/default.jpg",
  details: "Thuthuvalai is used mainly for lung health. It treats asthma and bronchitis. The plant strengthens respiratory system. It improves immunity. Used in traditional soups and medicines. Helps clear phlegm. Popular Siddha herb."
},

/* ================= YOGA & NATUROPATHY ================= */

{
  name: "Turmeric",
  botanical: "Curcuma longa",
  category: "Yoga & Naturopathy",
  image: "turmeric.jpg",
  details: "Turmeric is a powerful anti-inflammatory spice. It boosts immunity and digestion. Curcumin aids wound healing. It supports joint health. Turmeric purifies blood. Used in natural detox therapies. Essential in Indian households."
},
{
  name: "Ginger",
  botanical: "Zingiber officinale",
  category: "Yoga & Naturopathy",
  image: "turmeric.jpg",
  details: "Ginger improves digestion and reduces nausea. It relieves cold and cough. The root reduces inflammation. Ginger improves circulation. Used in detox drinks. It supports metabolism. Common natural remedy."
},
{
  name: "Garlic",
  botanical: "Allium sativum",
  category: "Yoga & Naturopathy",
  image: "images/default.jpg",
  details: "Garlic supports heart health. It lowers cholesterol and blood pressure. The plant boosts immunity. It improves blood circulation. Garlic has antibacterial properties. Used in detox therapy. Common medicinal food."
},
{
  name: "Cinnamon",
  botanical: "Cinnamomum verum",
  category: "Yoga & Naturopathy",
  image: "images/default.jpg",
  details: "Cinnamon helps regulate blood sugar. It improves digestion. The spice has antimicrobial properties. It supports metabolism. Cinnamon improves heart health. Used in herbal teas. Natural warming spice."
},
{
  name: "Coriander",
  botanical: "Coriandrum sativum",
  category: "Yoga & Naturopathy",
  image: "images/default.jpg",
  details: "Coriander supports detoxification. It improves digestion. Reduces bloating and acidity. Supports kidney function. Improves metabolism. Used in herbal water therapy. Common kitchen herb."
},

/* ================= HOMEOPATHY ================= */

{
  name: "Arnica",
  botanical: "Arnica montana",
  category: "Homeopathy",
  image: "images/default.jpg",
  details: "Arnica is used for muscle pain and injuries. It reduces swelling and bruises. Helps in post-trauma recovery. Improves blood circulation. Used after physical strain. Acts quickly in acute cases. Common homeopathic remedy."
},
{
  name: "Belladonna",
  botanical: "Atropa belladonna",
  category: "Homeopathy",
  image: "images/default.jpg",
  details: "Belladonna is used in sudden fever cases. It treats inflammation and headache. Acts rapidly in acute conditions. Helps in throat infections. Reduces redness and heat. Commonly prescribed remedy. Used under guidance."
},
{
  name: "Calendula",
  botanical: "Calendula officinalis",
  category: "Homeopathy",
  image: "images/default.jpg",
  details: "Calendula is known for wound healing. It has antiseptic properties. Used in cuts and burns. Soothes skin infections. Promotes tissue repair. Reduces inflammation. Safe and gentle remedy."
},
{
  name: "Nux Vomica",
  botanical: "Strychnos nux-vomica",
  category: "Homeopathy",
  image: "images/default.jpg",
  details: "Nux Vomica treats digestive disorders. Useful in acidity and constipation. Helps stress-related stomach issues. Improves metabolism. Used for sedentary lifestyle problems. Acts on nervous system. Common remedy."
},
{
  name: "Chamomile",
  botanical: "Matricaria chamomilla",
  category: "Homeopathy",
  image: "images/default.jpg",
  details: "Chamomile is known for calming effects. Helps anxiety and sleep disorders. Relieves stomach cramps. Reduces inflammation. Useful in children remedies. Promotes relaxation. Gentle herbal medicine."
}

];

/* ================= FUNCTIONS ================= */

function showPlant(p) {
  content.innerHTML = `
    <span class="badge">${p.category}</span>
    <h2><strong>${p.name}</strong></h2>
    <p><em>${p.botanical}</em></p>
    <img src="${p.image}" class="plant-img">
    <p>${p.details}</p>
  `;
}

search.addEventListener("input", () => {
  const value = search.value.toLowerCase().trim();
  plantList.innerHTML = "";

  if (value === "") {
    plantList.style.display = "none";
    content.innerHTML = `
      <h2>Introduction</h2>
      <ul>
      <li>India is rich in traditional systems of medicine based on medicinal plants.</li>
      <li>Medicinal plants have been used for thousands of years for natural healing.</li>
      <li>Systems like <strong>Ayurveda, Unani, Siddha, Yoga & Naturopathy, and Homeopathy</strong> depend on herbal remedies.</li>
      <li>These plants help in boosting immunity and preventing diseases.</li>
      <li>They are used in the form of leaves, roots, bark, seeds, and flowers.</li>
      <li>Herbal medicines are natural, affordable, and usually have fewer side effects.</li>
      <li>Ayurveda focuses on balancing the body, mind, and soul.</li>
      <li>Unani medicine treats illness by maintaining the balance of bodily humors.</li>
      <li>Siddha medicine is one of the oldest systems practiced mainly in South India.</li>
      <li>Yoga and Naturopathy promote natural living and detoxification.</li>
      <li>Homeopathy uses plant-based substances in diluted forms for healing.</li>
      <li>Medicinal plants play an important role in modern healthcare.</li>
      <li>Conservation of medicinal plants is essential for future generations.</li>
      <li>This Virtual Herbal Garden provides digital information about medicinal plants.</li>
      <li>It includes plant names, botanical names, categories, and medicinal uses.</li>
      <li>The website helps students, researchers, and the public learn interactively.</li>
      <li>It promotes awareness about traditional medicine systems.</li>
      <li>The project combines technology with traditional knowledge.</li>
      <li>It encourages sustainable and eco-friendly healthcare practices.</li>
      <li>This platform serves as an educational and informative resource.</li>
    </ul>

    `;
    return;
  }

  plantList.style.display = "block";

  plants
    .filter(p =>
      p.name.toLowerCase().includes(value) ||
      p.botanical.toLowerCase().includes(value)
    )
    .forEach(p => {
      const li = document.createElement("li");
      li.textContent = p.name;
      li.onclick = () => showPlant(p);
      plantList.appendChild(li);
    });
});
