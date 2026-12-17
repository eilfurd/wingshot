import Context from "./core/context";
import Mesh from "./core/graphics/mesh";
import Quad from "./core/graphics/primitives/quad";
import Shader from "./core/graphics/shader";

const canvas = document.getElementById("webgl");
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
Context.init(canvas);

/** @type {WebGL2RenderingContext} */
const gl = Context.get();
gl.viewport(0, 0, canvas.width, canvas.height);

const vertSrc =
`#version 300 es

layout (location = 0) in vec2 aPosition;
layout (location = 1) in vec3 aColor;

out vec3 vColor;

void main()
{
	vColor = aColor;
	gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const fragSrc =
`#version 300 es
precision mediump float;

in vec3 vColor;

out vec4 fragColor;

void main()
{
	fragColor = vec4(vColor, 1.0);
}`;

const shader = new Shader(vertSrc, fragSrc);

const quad = new Quad();

function render()
{
	gl.clearColor(0.1, 0.1, 0.1, 1.0);
	gl.clear(gl.COLOR_BUFFER_BIT);

	shader.bind();
	quad.draw();

	requestAnimationFrame(render);
}

requestAnimationFrame(render);