import Button from "./Button.jsx";

function App() {
    const handleClick = () => {
        alert("Button clicked!");
    };

    return (
        <div>
            <h1>My First React App</h1>

            <Button
                text="Click me"
                type="button"
                onClick={handleClick}
            />
        </div>
    );
}

export default App;
