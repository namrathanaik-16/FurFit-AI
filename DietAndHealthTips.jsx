import React from 'react';
import './DietAndHealthTips.css';

function DietAndHealthTips() {
    const safeFoods = [
        { name: "Carrots", desc: "Low-calorie, high in fiber and vitamin A. Good for their teeth." },
        { name: "Apples", desc: "Great source of vitamins A and C, and fiber. Remove seeds and core first." },
        { name: "White Rice", desc: "Easy to digest, often recommended for dogs with upset stomachs." },
        { name: "Chicken", desc: "A great source of protein. Must be cooked unseasoned without bones." },
        { name: "Peanut Butter", desc: "Excellent source of protein and healthy fats. Ensure it is Xylitol-free!" },
        { name: "Plain Yogurt", desc: "Good for the digestive system via probiotics. Must be plain with no artificial sweeteners." }
    ];

    const toxicFoods = [
        { name: "Chocolate", desc: "Contains methylxanthines which are highly toxic, causing vomiting, seizures, or worse." },
        { name: "Grapes & Raisins", desc: "Highly toxic even in small amounts; can cause sudden kidney failure." },
        { name: "Onions & Garlic", desc: "Can destroy a dog's red blood cells, leading to severe anemia." },
        { name: "Macadamia Nuts", desc: "Can cause weakness, vomiting, tremors, and hyperthermia." },
        { name: "Avocado", desc: "Contains persin, which can cause vomiting and diarrhea in dogs." },
        { name: "Xylitol (Artificial Sweetener)", desc: "Causes a massive insulin release leading to liver failure and hypoglycemia." }
    ];

    const generalTips = [
        {
            title: "Hydration is Key",
            text: "Always provide clean, fresh water. A general rule of thumb is dogs need about 1 ounce of water per pound of body weight per day.",
            icon: "💧"
        },
        {
            title: "Portion Control",
            text: "Measure food accurately using a measuring cup to prevent obesity. Follow your vet's recommendation rather than just the bag's guidelines.",
            icon: "⚖️"
        },
        {
            title: "Daily Exercise",
            text: "Adult dogs typically need at least 30 minutes to 2 hours of exercise daily, depending on their breed, age, and health.",
            icon: "🐕"
        },
        {
            title: "Dental Care",
            text: "Brush your dog's teeth regularly using dog-safe toothpaste to prevent periodontal disease, which can affect their heart and kidneys.",
            icon: "🪥"
        }
    ];

    return (
        <div className="diet-tips-container fade-in">
            <div className="diet-header card">
                <h2><span className="icon">🥗</span> Diet & Health Guidelines</h2>
                <p>Essential, factual information to keep your furry friend healthy and safe.</p>
            </div>

            <div className="tips-grid">
                {/* Safe Foods */}
                <div className="tips-card card safe-foods">
                    <h3 className="section-title text-success"><span className="icon">✅</span> Safe & Healthy Foods</h3>
                    <p className="section-desc">These human foods are generally safe for dogs in moderation, prepared plainly without seasonings or excess oils.</p>
                    <ul className="food-list">
                        {safeFoods.map((food, index) => (
                            <li key={index}>
                                <strong>{food.name}:</strong> <span>{food.desc}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Toxic Foods */}
                <div className="tips-card card toxic-foods">
                    <h3 className="section-title text-danger"><span className="icon">🚫</span> Toxic Foods to Avoid</h3>
                    <p className="section-desc">Keep these entirely out of reach. If ingested, contact a veterinarian or animal poison control immediately.</p>
                    <ul className="food-list">
                        {toxicFoods.map((food, index) => (
                            <li key={index}>
                                <strong>{food.name}:</strong> <span>{food.desc}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* General Health Tips */}
            <div className="general-tips-section">
                <h3 className="mb-3">General Wellness Tips</h3>
                <div className="wellness-grid">
                    {generalTips.map((tip, index) => (
                        <div key={index} className="wellness-card card">
                            <div className="wellness-icon">{tip.icon}</div>
                            <h4>{tip.title}</h4>
                            <p>{tip.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="disclaimer card mb-4">
                <strong><span className="icon">⚠️</span> Medical Disclaimer:</strong>
                <p>This information is for general educational purposes. Always consult with your veterinarian before making significant changes to your pet's diet, especially if they have underlying health conditions.</p>
            </div>
        </div>
    );
}

export default DietAndHealthTips;
