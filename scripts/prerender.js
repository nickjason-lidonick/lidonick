const fs = require("fs");
const path = require("path");
const Module = require("module");
const babel = require("@babel/core");
const React = require("react");
const { renderToString } = require("react-dom/server");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");
const BUILD_INDEX = path.join(ROOT, "build", "index.html");
const ROOT_PLACEHOLDER = /<div id="root"><\/div>/;

process.env.NODE_ENV = "production";
process.env.BABEL_ENV = "production";
if (process.env.PUBLIC_URL == null) {
  process.env.PUBLIC_URL = "";
}

require.extensions[".css"] = () => {};

const originalJsLoader = Module._extensions[".js"];
Module._extensions[".js"] = function loadSrcModule(module, filename) {
  if (filename.startsWith(SRC + path.sep)) {
    const source = fs.readFileSync(filename, "utf8");
    const result = babel.transformSync(source, {
      filename,
      babelrc: false,
      configFile: false,
      presets: [[require.resolve("babel-preset-react-app"), { runtime: "automatic" }]],
    });
    if (!result || typeof result.code !== "string") {
      throw new Error(`Failed to transform ${filename} for prerender`);
    }
    module._compile(result.code, filename);
    return;
  }
  return originalJsLoader(module, filename);
};

function prerenderHomepage() {
  if (!fs.existsSync(BUILD_INDEX)) {
    throw new Error("build/index.html is missing; run react-scripts build first");
  }

  const App = require(path.join(SRC, "App.js")).default;
  const markup = renderToString(React.createElement(App));
  if (!/<h1[^>]*>You(?:'|&#x27;)re only as good as your prompt\.<\/h1>/.test(markup)) {
    throw new Error("Prerendered homepage is missing the H1");
  }

  const html = fs.readFileSync(BUILD_INDEX, "utf8");
  if (!ROOT_PLACEHOLDER.test(html)) {
    throw new Error('build/index.html is missing an empty <div id="root"></div>');
  }

  fs.writeFileSync(BUILD_INDEX, html.replace(ROOT_PLACEHOLDER, `<div id="root">${markup}</div>`));
}

prerenderHomepage();
