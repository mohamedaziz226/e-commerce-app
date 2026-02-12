import { SideBar,Shopping,LeftBtn,TestConnection,Swiper_Slide,Popular,Top_informatic_products,
    Aboutus,Weeks_discount,Special_deal,FeaturedProducts ,Top_sport_products,Footer} from '../components/components';

const Home = () => {
  return (
    <div className='home w-full h-auto'>
      {/* ❌ RETIREZ <Header /> d'ici */}
      <SideBar />
      <Shopping />
      <LeftBtn />
      <TestConnection />
      <Swiper_Slide />
      <Popular />
      <Top_informatic_products />
      
      
      <div id="our-discount-section">
        <Weeks_discount />
      </div>
      
      <Special_deal />
      <FeaturedProducts />
      <Aboutus />
      <Top_sport_products />
      <Footer />
    </div>
  )
}

export default Home