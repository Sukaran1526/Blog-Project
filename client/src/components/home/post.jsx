import { useEffect } from "react";
import { useState } from "react";
import {API} from "../../service/api.js";
import {Box,Grid} from "@mui/material";
import Post from "./single_post.jsx";
import {Link} from "react-router-dom";
import { useSearchParams } from "react-router-dom";
const Posts=()=>{

    const [posts,setposts]=useState([]);

    const [searchParams]=useSearchParams();

    const category=searchParams.get('category');
    useEffect(()=>{
        const fetchData=async ()=>{
            let response=await API.getAllPosts({category:category || ''});
            if(response.isSuccess){
                setposts(response.data);
            }

        }
        fetchData();
    },[category])

    return (
        <>
            <Grid container spacing={2}>
        
            {
                posts && posts.length>0 ? posts.map(post=>(
                    <Grid size={{ lg: 3, md: 4, sm: 6, xs: 12 }}>
                        <Link to={`details/${post._id}`} style={{textDecoration:'none',color:'inherit'}}>
                            <Post post={post}/>
                        </Link>
                    </Grid>
                ))

                :<Box style={{color:'#878787',margin:'30px 80px',fontSize:18}}>no data available </Box>
            }  
            </Grid>
   
        </>
    )
}


export default Posts;