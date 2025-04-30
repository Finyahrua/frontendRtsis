// eslint-disable-next-line no-undef
module.exports = function (plop) {
  plop.setHelper("singular", (txt) =>
    txt.endsWith("s") ? txt.slice(0, -1) : txt
  );
  plop.setHelper("upperCase", (txt) => txt.toUpperCase());
  plop.setHelper("lowerCase", (txt) => txt.toLowerCase());
  plop.setHelper("capitalize", (txt) => {
    if (typeof txt !== "string" || txt.length === 0) return txt;
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  });

  plop.setGenerator("module", {
    description: "generate a new feature module",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Module name (e.g. users):",
      },
    ],
    actions: [
      // 1) slice
      {
        type: "add",
        path: "src/app/slices/{{lowerCase name}}Slice.js",
        templateFile: "plop-templates/slice.hbs",
      },
      {
        type: "add",
        path: "src/services/apis/{{lowerCase name}}.js",
        templateFile: "plop-templates/service.hbs",
      },
      // 2) page folder + index.jsx
      {
        type: "add",
        path: "src/pages/{{capitalize name}}/{{pascalCase name}}.jsx",
        templateFile: "plop-templates/page/index.jsx.hbs",
      },
      // 3) register slice in store.js
      {
        type: "modify",
        path: "src/app/store.js",
        pattern: /\/\* INJECT SLICE IMPORTS \*\//,
        template: `import {{camelCase name}}Reducer from "../app/slices/{{name}}Slice";\n$&`,
      },
      // 4) inject into the reducer map
      {
        type: "modify",
        path: "src/app/store.js",
        pattern: /\/\* INJECT SLICE REDUCERS \*\//,
        template: `{{camelCase name}}: {{camelCase name}}Reducer,\n    $&`,
      },

      // 5) register a route
      {
        type: "modify",
        path: "src/components/AppRoutes.jsx",
        pattern: /\/\* INJECT ROUTE IMPORTS \*\//,
        template: `import {{pascalCase name}} from "../pages/{{capitalize name}}/{{pascalCase name}}";\n$&`,
      },

      //   6) inject the <Route> inside the <Routes> block
      {
        type: "modify",
        path: "src/components/AppRoutes.jsx",
        pattern: /\{\s*\/\*\s*INJECT ROUTES\s*\*\/\s*\}/,
        template: `{privateRoute({
        path: "/{{lowerCase name}}",
        component: {{pascalCase name}},
        layout: MainLayout,
        })}$&`,
      },
      // 7) inject into the navbar
      {
        type: "modify",
        path: "src/components/navbar/navbar.jsx",
        pattern: /\/\* INJECT NAV ITEMS \*\//,
        template: `    {
      name: "{{capitalize name}}",
      link: "/{{lowerCase name}}",
      icon: <SmartButtonIcon />,
    },
    $&`,
      },
    ],
  });
};
