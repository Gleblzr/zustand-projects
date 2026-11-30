import { type Recipe, useRecipeStore } from "../store/store.ts";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const recipeSchema = z.object({
    name: z.string().min(2, "Enter min 2 symbols"),
    ingredients: z.string().trim().min(5, "Add some ingredients"),
    instructions: z.string().trim().min(5, "Describe the instruction"),
});

type recipeType = z.infer<typeof recipeSchema>;

const RecipeApp = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        resetField,
        setValue,
    } = useForm<recipeType>({
        resolver: zodResolver(recipeSchema),
        defaultValues: {
            name: "",
            ingredients: "",
            instructions: "",
        },
    });

    const recipes = useRecipeStore((state) => state.recipes);
    const addRecipe = useRecipeStore((state) => state.addRecipe);
    const removeRecipe = useRecipeStore((state) => state.removeRecipe);
    const updateRecipe = useRecipeStore((state) => state.updateRecipe);
    const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

    function onSubmit(data: recipeType) {
        if (editingRecipe) {
            updateRecipe({
                id: editingRecipe.id,
                ...data,
            });
            setEditingRecipe(null);
        } else {
            addRecipe({
                id: Date.now(),
                ...data,
            });
        }
        resetField("name");
        resetField("instructions");
        resetField("ingredients");
    }

    function removeHandler(id: number) {
        removeRecipe(id);
    }

    function editHandle(recipe: Recipe) {
        setEditingRecipe(recipe);
        setValue("name", recipe.name);
        setValue("ingredients", recipe.ingredients);
        setValue("instructions", recipe.instructions);
    }

    function handleReset() {
        setEditingRecipe(null);
        resetField("name");
        resetField("ingredients");
        resetField("instructions");
    }

    return (
        <div className="min-h-screen bg-white text-black py-10 px-4">
            <div className="max-w-xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">
                    Recipe Book
                </h1>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="border border-black p-5 mb-8 space-y-4"
                >
                    <h2 className="text-lg font-semibold">
                        {editingRecipe ? "Edit Recipe" : "New Recipe"}
                    </h2>

                    <div>
                        <label className="block text-sm mb-1">Dish Name</label>
                        <input
                            {...register("name")}
                            type="text"
                            placeholder="Pasta Carbonara"
                            className="w-full border border-neutral-400 p-2 focus:outline-none"
                        />
                        {errors.name && (
                            <p className="text-sm text-neutral-600 mt-1">
                                * {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Ingredients</label>
                        <textarea
                            {...register("ingredients")}
                            placeholder="Spaghetti, bacon, eggs..."
                            rows={3}
                            className="w-full border border-neutral-400 p-2 focus:outline-none"
                        />
                        {errors.ingredients && (
                            <p className="text-sm text-neutral-600 mt-1">
                                * {errors.ingredients.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Instructions</label>
                        <textarea
                            {...register("instructions")}
                            placeholder="1. Boil pasta..."
                            rows={4}
                            className="w-full border border-neutral-400 p-2 focus:outline-none"
                        />
                        {errors.instructions && (
                            <p className="text-sm text-neutral-600 mt-1">
                                * {errors.instructions.message}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-2 pt-2">
                        <button
                            type="submit"
                            className="bg-black text-white px-4 py-2 text-sm hover:bg-neutral-800 cursor-pointer"
                        >
                            {editingRecipe ? "Save" : "Add Recipe"}
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="border border-black text-black px-4 py-2 text-sm hover:bg-neutral-100 cursor-pointer"
                        >
                            Cancel
                        </button>
                    </div>
                </form>

                <div className="space-y-4">
                    {recipes.length === 0 ? (
                        <p className="text-sm text-neutral-500">No recipes yet.</p>
                    ) : (
                        recipes.map((recipe) => (
                            <div
                                key={recipe.id}
                                className="border border-black p-4 space-y-3"
                            >
                                <div className="flex justify-between items-start border-b border-neutral-200 pb-2">
                                    <h3 className="font-bold text-lg">{recipe.name}</h3>
                                    <div className="flex gap-3 text-sm">
                                        <button
                                            type="button"
                                            onClick={() => editHandle(recipe)}
                                            className={`hover:underline cursor-pointer ${
                                                editingRecipe?.id === recipe.id
                                                    ? "underline font-bold"
                                                    : ""
                                            }`}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => removeHandler(recipe.id)}
                                            className="text-neutral-600 hover:text-black hover:underline cursor-pointer"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs uppercase text-neutral-500 mb-1">
                                        Ingredients
                                    </p>
                                    <p className="text-sm whitespace-pre-line">
                                        {recipe.ingredients}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs uppercase text-neutral-500 mb-1">
                                        Instructions
                                    </p>
                                    <p className="text-sm whitespace-pre-line">
                                        {recipe.instructions}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecipeApp;
