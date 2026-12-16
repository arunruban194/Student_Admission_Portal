import http from '../../Api/http';
const VIEW_BASE_REST_API_URL = '/course';

class ViewService{
    getAllCourse(){
        return http.get(VIEW_BASE_REST_API_URL+'/viewcourses')
    }

    addCourse(course){
        return http.post(VIEW_BASE_REST_API_URL+'/addCourse', course)
    }
    getInstitutessById(instituteid){
        return http.get(VIEW_BASE_REST_API_URL+'/institute/'+instituteid)
    }
    getCourseById(courseid){
        return http.get(VIEW_BASE_REST_API_URL+'/'+courseid)
    }
    updateCourse(courseid,course){
        return http.put(VIEW_BASE_REST_API_URL+'/updatecourse/'+courseid,course);
    }
    deleteCourseById(courseid){
        return http.delete(VIEW_BASE_REST_API_URL+'/'+courseid)
    }

    
}

export default new ViewService();