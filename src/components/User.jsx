function User(props) {
    return (
        <div>
            <h1>User Component</h1>
            <p>Name:{props.data.name} and email:{props.data.email}</p>
        </div>
    )
}
export default User;