import React from 'react'

const Test = () => {
    const name = "Abdullah"

    const handleClick = () => {
        alert(Date())
    }
    return (
        <div>
            <h1>hello, {name}!</h1>
            <button onClick={handleClick}>Get date and time</button>
        </div>
    )
}

export default Test