import React, { useState } from "react";

const NewTemplate = () => {
    const [userName, setUserName] = useState("");
    const [password, setPasssword] = useState("");
    const handlesubmit = () => {
        window.alert(userName, password)

    }

    const handleInputChange = (e) => {
        console.log(e);
        if (e.target.name === "userName") {
            setUserName(e.target.value)
        }
        else if (e.target.name === "password") {
            setPasssword(e.target.value)
        }


    }



    return (
        <>
            <br /><br /><br />
            <form action="">
                {/* <br /> <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Enater UserName" />
                <br />  <br />  <input type="password" value={password} onChange={(e) => setPasssword(e.target.value)} placeholder="Enater Password" />
                <br />   <input type="Submit" onClick={handlesubmit} /> */}

                <br /> <input type="text" value={userName} onChange={handleInputChange} placeholder="Enater UserName" />
                <br />  <br />  <input type="password" value={password} onChange={handleInputChange} placeholder="Enater Password" />
                <br />   <input type="Submit" onClick={handlesubmit} />
            </form>

        </>
    )
}

export default NewTemplate;