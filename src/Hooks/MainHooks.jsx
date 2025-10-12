import axios from "axios"
import { useEffect, useState } from "react"

const useApps = ()=>{
    const[apps, setApps] =useState([])
    const[error, setError] = useState(false)
    const[loading, setloading] = useState(true)

    useEffect(()=>{
        setloading(true)
        axios('../Apps.json')
        .then(response => setApps(response.data))
        .catch(err => setError(err))
        .finally(()=>setloading(false));
    },[])
    return{apps, error, loading}
}
export default useApps