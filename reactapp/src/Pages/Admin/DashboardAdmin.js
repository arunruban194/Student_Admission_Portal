import AcademyService from './AcademyService';
import AdminService from './AdminService';
import StudentService from './StudentServiceAdmin';
import React, { useState } from 'react';
import * as ReactBootStarp from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import '../Style.css'
import { useEffect } from 'react';
import { fetchUserData } from '../../Api/AuthenticationService';




const MainWrapper = styled.div`
    padding-top:40px;
`;

export const AcademyAdmin = (props) => {
    const usenavigate = useNavigate();

    const [data, setData] = useState({});

    useEffect(()=>{
        if(data.username==="undefined"){
            localStorage.clear();
            usenavigate('/')
        }
    },)

    React.useEffect(() => {
        fetchUserData().then((response) => {
            setData(response.data);
        }).catch((e) => {
            localStorage.clear();

        })
    }, [])

    const [counts, setCounts] = useState({ institutes: '-', courses: '-', students: '-' });

    useEffect(() => {
        Promise.all([AcademyService.getAllInstitute(), AdminService.getAllCourse(), StudentService.getAllStudents()])
            .then(([institutes, courses, students]) => setCounts({
                institutes: institutes.data.length,
                courses: courses.data.length,
                students: students.data.length
            })).catch((error) => console.log(error));
    }, [])

    const logOut = () => {
        sessionStorage.clear()
        localStorage.clear();
        usenavigate('/');

    }

    return (
        <div className='area'>
            <ul class="circles">
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
            </ul>
            <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.3/css/bootstrap.min.css"
                integrity="sha384-MCw98/SFnGE8fJT3GXwEOngsV7Zt27NXFoaoApmYm81iuXoPkFOJwJ8ERdknLPMO" crossorigin="anonymous" />
            <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.5.0/css/all.css"
                integrity="sha384-B4dIYHKNBt8Bc12p+WXckhzcICo0wtJAoU8YZTY5qE0Id1GSseTk6S+L3BlXeVIU" crossorigin="anonymous"></link>

            <ReactBootStarp.Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
                <ReactBootStarp.Container>
                    <ReactBootStarp.Navbar.Brand href="/admin/dashboard">Student Admission Portal</ReactBootStarp.Navbar.Brand>
                    <ReactBootStarp.Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <ReactBootStarp.Navbar.Collapse id="responsive-navbar-nav">
                        <ReactBootStarp.Nav className="me-auto">
                            <ReactBootStarp.Nav.Link className="gradient" href="/admin/academyadmin">Academy</ReactBootStarp.Nav.Link>
                            <ReactBootStarp.Nav.Link className="gradient" href="/admin/courseadmin">Course</ReactBootStarp.Nav.Link>
                            <ReactBootStarp.Nav.Link className="gradient" href="/admin/studentadmin">Students</ReactBootStarp.Nav.Link>

                            <ReactBootStarp.Nav.Link className="gradient" href="/admin/news">News Feed</ReactBootStarp.Nav.Link>
                        </ReactBootStarp.Nav>
                        <ReactBootStarp.Nav>
                            <ReactBootStarp.NavDropdown className="gradient" title="More Info" id="collasible-nav-dropdown">
                                <ReactBootStarp.NavDropdown.Item href="/admin/Profile">Profile</ReactBootStarp.NavDropdown.Item>
                                <ReactBootStarp.NavDropdown.Item href="/admin/moreinfo">About</ReactBootStarp.NavDropdown.Item>
                                <ReactBootStarp.NavDropdown.Divider />
                                <ReactBootStarp.NavDropdown.Item onClick={() => logOut()}>LogOut</ReactBootStarp.NavDropdown.Item>
                            </ReactBootStarp.NavDropdown>
                        </ReactBootStarp.Nav>
                    </ReactBootStarp.Navbar.Collapse>
                </ReactBootStarp.Container>
            </ReactBootStarp.Navbar>
            <br />
            <ReactBootStarp.Container>
                <ReactBootStarp.Row>
                    {[['Institutes', counts.institutes, '/admin/academyadmin'],
                      ['Courses', counts.courses, '/admin/courseadmin'],
                      ['Enrolments', counts.students, '/admin/studentadmin']].map(([name, count, link]) => (
                        <ReactBootStarp.Col md={4} key={name}>
                            <ReactBootStarp.Card className="text-center mb-3">
                                <ReactBootStarp.Card.Body>
                                    <ReactBootStarp.Card.Title>{name}</ReactBootStarp.Card.Title>
                                    <h2>{count}</h2>
                                    <ReactBootStarp.Button href={link}>Open</ReactBootStarp.Button>
                                </ReactBootStarp.Card.Body>
                            </ReactBootStarp.Card>
                        </ReactBootStarp.Col>
                    ))}
                </ReactBootStarp.Row>
            </ReactBootStarp.Container>
        </div>
    )
}

export default AcademyAdmin;
