import { useState, useEffect } from "react";
import Pagination from "./Pagination";

function RegForm(){

    // all users
        // get users from local storage when page reloads
        const [users, setUsers] = useState(() => {
            const savedUsers = localStorage.getItem("users");

            if(savedUsers){
                return JSON.parse(savedUsers)
            }

            return[];
        });

        // editIndex
        const [editIndex, setEditIndex] = useState(null);

        // sort 
        const [sort, setSort] = useState("");

        // search
        const [search, setSearch] = useState("");

        // pagination
        const [currentPage, setCurrent] = useState(1);
        const recordsPerPage = 3;

        const [name, setName] = useState("");
        const [email, setEmail] = useState("");
        const [password, setPwd] = useState("");
        const [phone, setPhone] = useState("");
        const [gender, setGender] = useState("");
        const [city, setCity] = useState("");
        const [skills, setSkills] = useState([]);

        // errors
        const [nameError, setNameError] = useState("");
        const [emailError, setEmailError] = useState("");
        const [passwordError, setPasswordError] = useState("");
        const [phoneError, setPhoneError] = useState("");
        const [genderError, setGenderError] = useState("");
        const [cityError, setCityError] = useState("");
        const [skillsError, setSkillsError] = useState("");


        // Save users to localStorage whenever users changes
        useEffect(() => {
            localStorage.setItem("users", JSON.stringify(users)
        );
        }, [users]);

        useEffect(() => {
            console.log("New User Added Successfully...!")
        }, [users]);


        // skills
        const handleSkills = (skill) => {

            // if exists, remove it
            if(skills.includes(skill)){

                // filter: checks every item
                setSkills(skills.filter((item) => item !== skill));
            }

            // if not, add it
            else{
                setSkills([...skills, skill]);
            }
        };


    // submit button (used 2 times: new & update)
        const handleSubmit = (e) => {
            e.preventDefault()

            // Clear previous errors
            setNameError("");
            setEmailError("");
            setPasswordError("");
            setPhoneError("");
            setGenderError("");
            setCityError("");
            setSkillsError("");

            let isValid = true;

            //validation
            if(name.trim() === ""){
                setNameError("Name is required...!");
                isValid = false;
            } else if(!/^[A-Za-z ]+$/.test(name)){
                setNameError("Name should contain letters A-Z only...!");
                isValid = false;
            }

            if(email.trim() === ""){
                setEmailError("Email is required...!");
                isValid = false;
            } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
                setEmailError("Enter valid Email Id...!");
                isValid = false;
            }

            if(password === ""){
                setPasswordError("Password is required...!");
                isValid = false;
            } else if(!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])[A-Za-z0-9]+$/.test(password)){
                setPasswordError("Password invalid...!");
                isValid = false;
            }

            if(phone.trim() === ""){
                setPhoneError("Phone number is required...!");
                isValid = false;
            } else if(!/^[0-9]{10}$/.test(phone)){
                setPhoneError("Phone must be 10 digits only...!");
                isValid = false;
            }

            if(gender === ""){
                setGenderError("Gender is required...!");
                isValid = false;
            }

            if(city.trim() === ""){
                setCityError("City is required...!");
                isValid = false;
            }

            if(skills.length === 0){
                setSkillsError("Enter atleast one skill...!");
                isValid = false;
            }

            if(!isValid){
                return;
            }

            // new user
            const user = {
                id: Date.now(),
                name: name,
                email: email,
                password: password,
                phone: phone,
                gender: gender,
                city: city,
                skills: skills
            };

            // if not exist, add new
            if(editIndex === null){
                setUsers([...users, user]);
            }

            // if exist, update
            else{
                const updateUsers = [...users];

                // give same id after update
                user.id = users[editIndex].id;

                // replace updated data to the old one
                updateUsers[editIndex] = user;
                setUsers(updateUsers);
                setEditIndex(null);
            }

            // clear
            setName("");
            setEmail("");
            setPwd("");
            setPhone("");
            setGender("");
            setCity("");
            setSkills([]);
        };

    // edit User
        const handleEdit = (index) => {

            // looks at the user clicked for edit
            const user = users[index]

            setName(user.name);
            setEmail(user.email);
            setPwd(user.password);
            setPhone(user.phone);
            setGender(user.gender);
            setCity(user.city);
            setSkills(user.skills);

            setEditIndex(index);

            // clear errors
            setNameError("");
            setEmailError("");
            setPasswordError("");
            setPhoneError("");
            setGenderError("");
            setCityError("");
            setSkillsError("");

            // scroll to top
            window.scrollTo(0,0);
        };
 
    // delete user
        const handleDelete = (index) => {
            const updateUsers = [...users];
            
            // index = delete walu; 1 = number of items to delete
            updateUsers.splice(index, 1);
            setUsers(updateUsers);

            if (editIndex === index) {

                setName("");
                setEmail("");
                setPwd("");
                setPhone("");
                setGender("");
                setCity("");
                setSkills([]);

                setEditIndex(null);
            }

            else if (editIndex !== null && index < editIndex) {
                setEditIndex(editIndex - 1);
            }
        };

    // serach users
        let filteredUsers = users.filter((user) => {
            return(
                user.name.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toUpperCase().includes(search.toUpperCase()) ||
                user.phone.includes(search)
            );
        });

    // sort users
        if (sort === "az"){

            // temporary names
            filteredUsers.sort((a,b) =>

            // compare names
            a.name.localeCompare(b.name));
        }

        if (sort === "za"){

            // temporary names
            filteredUsers.sort((a,b) =>

            // compare names
            b.name.localeCompare(a.name));
        }

        const totalPages = Math.ceil(filteredUsers.length / recordsPerPage);

        const startIndex = (currentPage - 1) * recordsPerPage;

        const currentUsers = filteredUsers.slice(
            startIndex,
            startIndex + recordsPerPage
        );
    
    return(
        <div className="app-container">
            {/* heading */}
            <div className="bg-dark text-white text-center p-3">
                <h2>User Form</h2>
            </div>

            <div className="container">
                <div className="card p-4 shadow">
                    <h2 className="text-center mb-4">Registeration</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="row">

                            {/* name */}
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Mahek Kapadia"
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)
                                    }
                                />
                                
                                {/* if error, show. if not, don't show */}
                                { nameError ? (
                                    <div className="text-danger mt-1">{nameError}</div>
                                ) : null}
                            </div>

                            {/* email */}
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="mahekkapadia123@gmail.com"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    } 
                                />
                                
                                {/* if error, show. if not, don't show */}
                                { emailError ? (
                                    <div className="text-danger mt-1">{emailError}</div>
                                ) : null}
                            </div>
                        </div>


                        <div className="row">
                            
                            {/* password */}
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Please enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPwd(e.target.value)
                                    } 
                                />
                                
                                {/* if error, show. if not, don't show */}
                                { passwordError ? (
                                    <div className="text-danger mt-1">{passwordError}</div>
                                ) : null}
                            </div>

                            {/* phone */}
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Phone number</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    className="form-control"
                                    placeholder="Please enter your Phone number"
                                    value={phone}
                                    onChange={(e) =>{
                                        const value = e.target.value;
                                            if(/^[0-9]*$/.test(value)){
                                                setPhone(e.target.value)
                                            }
                                        }} 
                                />
                                
                                {/* if error, show. if not, don't show */}
                                { phoneError ? (
                                    <div className="text-danger mt-1">{phoneError}</div>
                                ) : null}
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">City</label>
                            <select
                                className="form-select"
                                value={city}
                                onChange={(e) =>
                                  setCity(e.target.value)
                                }
                            >

                                <option value="">Select City</option>
                                <option value="Surat">Surat</option>
                                <option value="Ahemdabad">Ahemdabad</option>
                                <option value="Rajkot">Rajkot</option>
                                <option value="Mumbai">Mumbai</option>
                                <option value="Delhi">Delhi</option>
                                <option value="Vadodra">Vadodra</option>
                            </select>

                            { cityError ? (
                                <div className="text-danger mt-1">{cityError}</div>
                            ) : null}
                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">
                                <label className="form-label d-block">Gender</label>

                                <div className="d-flex align-items-center gap-4">

                                    <label className="d-flex align-items-center gap-2">Male
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="Male"
                                            checked={gender === "Male"}
                                            onChange={(e) =>
                                                setGender(e.target.value)
                                            } 
                                        />
                                    </label>
    
                                    <label className="d-flex align-items-center gap-2">Female
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="Female"
                                            checked={gender === "Female"}
                                            onChange={(e) =>
                                                setGender(e.target.value)
                                            } 
                                        />
                                    </label>
    
                                    <label className="d-flex align-items-center gap-2">Other
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="Other"
                                            checked={gender === "Other"}
                                            onChange={(e) =>
                                                setGender(e.target.value)
                                            } 
                                        />
                                    </label>
                                </div>
                                
                                { genderError ? (
                                    <div className="text-danger mt-1">{genderError}</div>
                                ) : null}
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label d-block">Skills</label>

                                <div className="d-flex align-items-center gap-4">

                                    <label className="d-flex align-items-center gap-2">HTML 
                                        <input
                                            type="checkbox"
                                            checked={skills.includes("HTML")}
                                            onChange={() =>
                                                handleSkills("HTML")
                                            } 
                                        />
                                    </label>

                                    <label className="d-flex align-items-center gap-2">CSS
                                        <input 
                                            type="checkbox"
                                            checked={skills.includes("CSS")}
                                            onChange={() =>
                                                handleSkills("CSS")
                                            } 
                                        />
                                    </label>

                                    <label className="d-flex align-items-center gap-2">JS
                                        <input
                                            type="checkbox"
                                            checked={skills.includes("JS")}
                                            onChange={() =>
                                                handleSkills("JS")
                                            } 
                                        />
                                    </label>

                                    <label className="d-flex align-items-center gap-2">React
                                        <input
                                            type="checkbox"
                                            checked={skills.includes("React")}
                                            onChange={() =>
                                                handleSkills("React")
                                            } 
                                        />
                                    </label>  
                                </div>
                                
                                { skillsError ? (
                                    <div className="text-danger mt-1">{skillsError}</div>
                                ) : null}
                            </div>
                        </div>

                        <button
                        type="submit"
                        className="btn btn-primary"
                        >
                            {editIndex === null
                                ? "Add User"
                                : "Update User"}

                        </button>

                        <div className="mt-5">
                            <h2>Search & Sort</h2>
                            <div className="row">
                                <div className="col-md-6">
                                    <label className="form-label">Search</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search by name, email,..."
                                        value={search}
                                        onChange={(e) =>{
                                            setSearch(e.target.value);
                                            setCurrent(1);
                                        }} 
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Sort By</label>

                                    <select
                                        className="form-select"
                                        value={sort}
                                        onChange={(e) =>{
                                            setSort(e.target.value);
                                            setCurrent(1);
                                        }
                                        } 
                                    >

                                        <option value="">Sort By</option>
                                        <option value="az">A-Z</option>
                                        <option value="za">Z-A</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 mb-5">
                            <h2>User Records</h2>

                            <table className="table">
                                <thead  className="table-dark">
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Password</th>
                                        <th>Phone No.</th>
                                        <th>Gender</th>
                                        <th>City</th>
                                        <th>Skills</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>   

                                <tbody>
                                    {currentUsers.map((user) =>(
                                        <tr key={user.id}>
                                            <td>{user.id}</td>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>{user.password}</td>
                                            <td>{user.phone}</td>
                                            <td>{user.gender}</td>
                                            <td>{user.city}</td>
                                            <td>
                                                {user.skills.map((skill, i) =>(
                                                    <span 
                                                        key={i}
                                                        className="badge bg-info text-white me-1"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </td>
                                            <td>
                                                <button 
                                                    type="button"
                                                    className="btn btn-warning btn-sm d-block mb-2"
                                                    onClick={() => 
                                                        handleEdit(users.indexOf(user))
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button 
                                                    type="button"
                                                    className="btn btn-danger btn-sm d-block mb-2"
                                                    onClick={() => 
                                                        handleDelete(users.indexOf(user))
                                                    } 
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>      
                            </table>

                            {totalPages > 1 && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    setCurrent={setCurrent}
                                />
                            )}


                            {/* 0 user */}
                            {filteredUsers.length === 0 && (
                                <p className="text-center">No users found...!</p>
                            )}

                        </div>
                    </form>
                </div>
            </div>

        </div>
    );
}
export default RegForm;