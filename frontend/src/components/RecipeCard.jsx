export default function RecipeCard({ recipe, onAddMissing }) {
  return (
    <article className="card">
      <h3>{recipe.title}</h3>
      <p><strong>Kategori:</strong> {recipe.category}</p>
      <p><strong>Hazırlama:</strong> {recipe.prepTime} dk | <strong>Kalori:</strong> ~{recipe.calories}</p>
      <p><strong>Malzemeler:</strong> {recipe.ingredients.join(', ')}</p>
      <ol>
        {recipe.steps.map((step, idx) => <li key={idx}>{step}</li>)}
      </ol>
      {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
        <div className="missing">
          <strong>Eksikler:</strong> {recipe.missingIngredients.join(', ')}
          <button onClick={() => onAddMissing(recipe.missingIngredients)}>Alışveriş listesine ekle</button>
        </div>
      )}
      <iframe
        src={recipe.youtubeUrl}
        title={recipe.title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </article>
  );
}
