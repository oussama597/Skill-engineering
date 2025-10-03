<template>
    <Header></Header>
    <ContactPart></ContactPart>
    <Footer></Footer>
  </template>
  
  <script>
  import Header from '../components/Header.vue';
  import ContactPart from '../components/Contact/ContactPart.vue';
  import Footer from '../components/Footer.vue';
  
  export default {
    components: {
      Header,
      ContactPart,
      Footer
    }
  }
  </script>
  
