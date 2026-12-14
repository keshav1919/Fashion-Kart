import Footer from '@/shared/components/footer'
import Header from '@/shared/components/header'
import React from 'react'
import ProductDetailsCard from './components/ProductDetailCard'

const page = () => {
    return (
        <div>
            <Header />
            <ProductDetailsCard />
            <Footer />
        </div>
    )
}

export default page
