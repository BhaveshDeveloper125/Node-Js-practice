export default function Login(){
    return `

        <form action="/submit" method="post">
            <input type="text" name="name" id="name" placeholder="Enter name">
            <br>
            <input type="password" name="password" id="password" placeholder="Enter password">
            <br>
            <input type="submit" value="Submit">
        </form>

    `;
}