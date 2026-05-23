function Button() {
    const clickMe = () => {
        alert('Hey , just you clicked me, you made my day');
    }
    return(
        <button onClick={() => clickMe()}>Click me,I'm very much alive</button>
    ) 
}
export default Button
;