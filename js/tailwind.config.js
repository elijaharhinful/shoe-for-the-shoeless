tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#FBBF24", // Warm gold/yellow
                secondary: "#0D9488", // Professional teal
                "background-light": "#FFFFFF",
                "background-dark": "#0F172A",
            },
            fontFamily: {
                display: ["Outfit", "sans-serif"],
                body: ["Plus Jakarta Sans", "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.5rem",
                'xl': '1rem',
                '2xl': '1.5rem',
            },
        },
    },
};
