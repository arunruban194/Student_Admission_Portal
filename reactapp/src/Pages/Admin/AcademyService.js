import http from '../../Api/http';
const VIEW_BASE_REST_API_URL = '/institute';

class AcademyService{
    getAllInstitute(){
        return http.get(VIEW_BASE_REST_API_URL+'/viewinstitute')
    }

    addInstitute(institute){
        return http.post(VIEW_BASE_REST_API_URL+'/addInstitute', institute)
    }
    getInstituteById(instituteid){
        return http.get(VIEW_BASE_REST_API_URL+'/'+instituteid)
    }
    updateInstitute(instituteid,institute){
        return http.put(VIEW_BASE_REST_API_URL+'/updateinstitute/'+instituteid,institute);
    }
    deleteInstituteById(instituteid){
        return http.delete(VIEW_BASE_REST_API_URL+'/'+instituteid)
    }

    
}

export default new AcademyService();