export default function ButtonElement() {

    function handleClick() {
        alert('Button clicked!');
    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>

    );
}