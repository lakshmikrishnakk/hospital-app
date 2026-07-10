import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'
import axios, { Axios } from 'axios'

const ViewAllPatient = () => {
    const [data, changeData] = useState([])
const fetchData =()=>{
    axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/hospital-data.json").then(
        (response) => {
            changeData(response.data)
        }
    ).catch()
}
useEffect(
    ()=>
    {
        fetchData()
    },[]
)

    return (
        <div>
            <NavigationBar/>
            <table class="table">
                <thead>
                    <tr>
                        <th scope="col">Patient Id</th>
                        <th scope="col">Name</th>
                        <th scope="col">Age</th>
                        <th scope="col">Gender</th>
                        <th scope="col">BloodGroup</th>
                        <th scope="col">Doctor</th>
                        <th scope="col">Room</th>
                        <th scope="col">Mobile</th>
                    </tr>
                </thead>
                <tbody>
                {data.map(
                    (Value, index) => {
                        return (
                            
                                <tr>
                                    <th scope="row">{Value.patientId}</th>
                                    <td>{Value.name}</td>
                                    <td>{Value.age}</td>
                                    <td>{Value.gender}</td>
                                    <td>{Value.bloodGroup}</td>
                                    <td>{Value.doctor}</td>
                                    <td>{Value.room}</td>
                                    <td>{Value.mobile}</td>
                                </tr>
                    )}
                )}
                            </tbody>
                            </table>
                            </div>
                        )}

export default ViewAllPatient