import Banner from '../banner/banner.jsx'
import Categories from './categories.jsx';
import { Grid } from '@mui/material';
import Posts from './post.jsx';

const Home = () => {
    return (
        <>
            <Banner/>

            <Grid container spacing={2}>

                {/* LEFT SIDE */}
                <Grid size={{ lg: 2, md: 3, sm: 4, xs: 12 }}>
                    <Categories/>
                </Grid>

                {/* RIGHT SIDE */}
                <Grid size={{ lg: 10, md: 9, sm: 8, xs: 12 }}>
                    <Posts/>
                </Grid>

            </Grid>
        </>
    )
}

export default Home;