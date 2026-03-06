import React from 'react'

const ProfileCardFn = () => {
const obj=[{
    Name:"prem",
    DOB:"06/12/2002",
    Gmail:"prem@gmail.com",
    City:"Chennai",
    Education:"BSC",
    Skills:["html5","css","Bootsrap","javascript"]
}]
    return (
    <>
    <div>
        {obj.map((e,i)=>(
            <div>
            <h3>Name:{e.Name}</h3>
            <h3>DOB:{e.DOB}</h3>
            <h3>Gmail:{e.Gmail}</h3>
            <h3>City:{e.City}</h3>
            <h3>Education:{e.Education}</h3>
            <h3>Skills:{e.Skills}</h3>
            <ul>
                {e.Skills.map((e,i)=>(
                    <li key={i}>{e}</li>
                ))}
            </ul>
            
            </div>
        
        ))}
    </div>
    </>
  )
}

export default ProfileCardFn
 