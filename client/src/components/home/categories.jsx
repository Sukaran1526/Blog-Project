import { Button,Table, TableBody, TableCell, TableHead, TableRow,styled } from "@mui/material";
import { categories } from "../../constants/data";
import {Link,useSearchParams } from 'react-router-dom';
const StyledTable=styled(Table)`
    border: 1px solid rgb(116, 20, 20);
`

const Styledbutton=styled(Button)`
    margin: 20px;
    width: 85%;
    background: #6495ED;
    color: #fff;
`

const Styledlink=styled(Link)`
    text-decoration:none;
    color:inherit;
`

const Categories=()=>{

    const [searchParams]=useSearchParams();
    const category=searchParams.get('category');

    return (
        <>
            <Styledlink to={`/create?category=${category || ''}`}>
                <Styledbutton>Create Blog</Styledbutton>
            </Styledlink>
            <StyledTable>
                <TableHead>
                    <TableRow>
                        <TableCell>
                            <Styledlink to='/'>
                                All Categories
                            </Styledlink>
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {
                        categories.map(category=>(
                            <TableRow key={category.id}>
                                <TableCell>
                                    <Styledlink to={`/?category=${category.type}`}>
                                        {category.type}
                                    </Styledlink>
                                </TableCell>
                            </TableRow>
                        ))
                    }
                    
                </TableBody>
            </StyledTable>
        </>
    )
}
export default Categories;