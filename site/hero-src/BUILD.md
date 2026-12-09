# Rebuild the hero
npm install
npx esbuild src/main.jsx --bundle --minify --jsx=automatic --format=iife --target=es2019 --define:process.env.NODE_ENV='"production"' --outfile=../hero.bundle.js
npx tailwindcss -c tailwind.config.js -i src/input.css -o ../hero.css --minify
