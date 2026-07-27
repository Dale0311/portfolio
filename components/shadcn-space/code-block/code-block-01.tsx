import { CodeBlock } from "@/components/ui/code-block";

const code = `import { Button } from "@/components/ui/button" 
export function MyComponent(){ 
  const problem = "Something isn't working." 
  const solution = "Let's build it better." 
  return ( 
    <Button> {problem ? solution : "Ship it 🚀"} </Button> 
    ) 
  }`;

export default function CodeBlockDefault() {
  return (
    <div className="w-full max-w-2xl">
      <CodeBlock code={code} filename="life.tsx" language="tsx" className="" />
    </div>
  );
}
