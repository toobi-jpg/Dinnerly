export interface MealPreview {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
}

export interface MealPreviewResponse {
  meals: MealPreview[] | null;
}

export interface MealDetail {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;

  [key: string]: string | null;
}

export interface MealDetailResponse {
  meals: MealDetail[] | null;
}
