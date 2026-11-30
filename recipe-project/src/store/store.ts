import { create } from "zustand";
import { persist } from "zustand/middleware"

export type Recipe = {
    id: number,
    name: string,
    ingredients: string,
    instructions: string
}

type RecipeStore = {
    recipes: Recipe[],
    addRecipe: (recipe: Recipe) => void,
    removeRecipe: (id: number) => void,
    updateRecipe: (updatedRecipe: Recipe) => void
}


export const useRecipeStore = create<RecipeStore>()(
    persist(
        (setState) => ({
            recipes: [],
            addRecipe: (recipe) =>
                setState((state) => ({
                    recipes: [...state.recipes, recipe],
                })),

            removeRecipe: (id) =>
                setState((state) => ({
                    recipes: state.recipes.filter((recipe) => recipe.id !== id),
                })),

            updateRecipe: (updatedRecipe) =>
                setState((state) => ({
                    recipes: state.recipes.map((recipe) =>
                        recipe.id === updatedRecipe.id ? updatedRecipe : recipe
                    ),
                })),
        }),
        {
            name: "recipes-storage",
        }
    )
);