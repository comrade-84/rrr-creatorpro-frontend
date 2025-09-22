<template>
    <div>
<Navbar/>
<Herosection/>
<Features/>
    <Testimonial/>
    <Foooter/>
    </div>
</template>

<script>
import Navbar from '@/components/Landingpage/Navbar.vue';
import Herosection from '@/components/Landingpage/Hero.vue';

import Features from '@/components/Landingpage/features.vue';
import Testimonial from '@/components/Landingpage/Testimonial.vue';
import Foooter from '@/components/Landingpage/Foooter.vue';

export default {
    components: {
        Navbar,
        Herosection,
        Features,
        Testimonial,
        Foooter

    }
}

</script>

<style  scoped>

</style>