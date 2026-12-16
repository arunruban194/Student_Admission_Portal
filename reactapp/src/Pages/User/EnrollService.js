import http from '../../Api/http';
const VIEW_BASE_REST_API_URL = '/student';

class EnrollService{
    getAllStudents(){
        return http.get(VIEW_BASE_REST_API_URL+'/viewStudents')
    }

    getById(id){
        return http.get(VIEW_BASE_REST_API_URL+'/particular/'+id)
    }

    addStudent(student){
        return http.post(VIEW_BASE_REST_API_URL+'/addStudent', student)
    }
    getStudentById(studentid){
        return http.get(VIEW_BASE_REST_API_URL+'/'+studentid)
    }
    updateStudent(studentid,student){
        return http.put(VIEW_BASE_REST_API_URL+'/updateStudent/'+studentid,student);
    }
    deleteStudentById(studentid){
        return http.delete(VIEW_BASE_REST_API_URL+'/'+studentid)
    }

    
}

export default new EnrollService();