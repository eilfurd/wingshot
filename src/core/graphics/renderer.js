import Context from "../context";

class Renderer
{
    static #program;

    static #createShader(type, src)
    {
        /** @type {WebGL2RenderingContext} */
        const gl = Context.get();

        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        {
            const info = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(`${type == gl.VERTEX_SHADER ? "Vertex" : "Fragment" } Shader Compilation Error: ` + info);
        }

        return shader;
    }

    static #createProgram(vertShader, fragShader)
    {
        /** @type {WebGL2RenderingContext} */
        const gl = Context.get();

        Renderer.#program = gl.createProgram();
        gl.attachShader(Renderer.#program, vertShader);
        gl.attachShader(Renderer.#program, fragShader);
        gl.linkProgram(Renderer.#program);

        gl.detachShader(vertShader);
        gl.deleteShader(vertShader);

        gl.deleteShader(fragShader);
        gl.deleteShader(fragShader);

        if (!gl.getProgramParameter(gl.LINK_STATUS))
        {
            const info = gl.getProgramInfoLog(Renderer.#program);
            gl.deleteProgram(Renderer.#program);
            throw new Error("Program Linking Error: " + info);
        }
    }

    static init()
    {
        /** @type {WebGL2RenderingContext} */
        const gl = Context.get();

        const vertSrc = 
        `#version 300 es

        in vec2 aPos;

        void main()
        {
            gl_Position = vec4(aPos, 0.0, 1.0);
        }`;

        const fragSrc =
        `#version 300 es
        precision mediump float;

        out vec4 fragColor;

        void main()
        {
            fragColor = vec4(1.0);
        }`;

        const vertShader = Renderer.#createShader(gl.VERTEX_SHADER, vertSrc);
        const fragShader = Renderer.#createShader(gl.FRAGMENT_SHADER, fragSrc);
        Renderer.#program = Renderer.#createProgram(vertShader, fragShader);
    }
}

export default Renderer;