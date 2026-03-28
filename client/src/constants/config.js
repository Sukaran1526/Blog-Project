// API_NOTIFICATION_MESSAGES

import { UploadFile } from "@mui/icons-material"


export const API_NOTIFICATION_MESSAGES={
    loading:{
        title:'loading....',
        message:'data is being loaded,please wait '
    },
    success:{
        title:'success',
        message:'data successfully loaded'
    },
    responseFailure:{
        title:'Error',
        message:'An error occured while fetching response from server .please try again'
    },
    requestFailure:{
        title:'Error',
        message:'An error occured while parsing request data .please try again'
    },
    networkerror:{
        title:'Error',
        message:'unable to connect with server .please try again'
    }

}


//API SERVICE CALL
// SAMPLE REQUEST
// NEED SERVICE CALL :{url:'/',method:'POST/GET/PUT/DELETE' params:true/false,query:true/false}
export const SERVICE_URLS={
    userSignup:{
        url:'/signup',method:'POST'
    },
    userLogin:{url:'/login',method:'POST'},
    uploadFile:{url:'/file/upload',method:'POST'},
    createPost:{url:'/create',method:'POST'},
    getAllPosts:{url:'/posts',method:'GET',params:true},
    getPostById:{url:'post',method:'GET',query:true},
    updatePost:{url:'update',method:'PUT',query:true},
    deletePost:{url:'delete',method:'DELETE',query:true},
    newComment:{url:'/comment',method:'POST'},
    getAllcomments:{url:'/comments',method:'GET',query:true},
    deleteComment:{url:'/comment/delete',method:'DELETE',query:true}
}