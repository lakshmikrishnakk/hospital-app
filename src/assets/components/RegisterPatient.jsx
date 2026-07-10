import React from 'react'
import NavigationBar from './NavigationBar'


const RegisterPatient = () => {
    return (
        <div>
            <NavigationBar/>

            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md col-lg-12 col-xl-12 col-xxl-12"></div>
                    <div className="row g-3">
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Patient id</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Full Name</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Age</label>
                            <input type="number" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Gender</label>
                            <input type="radio" />Male
                            <input type="radio" />Female

                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Blood Group</label>
                            <input type="text" className="form-control" />Transmission
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Mobile Number</label>
                            <input type="number" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Email Address</label>
                            <input type="email" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Disease</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Docter assigned</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Admission Date</label>
                            <input type="date" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Room Number</label>
                            <input type="number" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">
                            <label htmlFor="" className="form-label">Address</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6 col-md6 col-lg-4 col-xl-4 col-xxl-4">

                            <button className="btn btn-success">REGISTER PATIENT</button>

                        </div>
                    </div>
                </div>
            </div>



        </div>
    )
}

export default RegisterPatient