import React, {useMemo, useState} from 'react';
import {SafeAreaView, View, Text, TextInput, Image, ScrollView, Pressable, Modal, Alert, StyleSheet} from 'react-native';

const PRODUCTS = [
 {id:1,name:'خيوط الخيش الطبيعية',price:2500,image:require('./assets/twine-jute.jpg'),category:'خيوط وأشغال يدوية'},
 {id:2,name:'الخيوط الملونة',price:1500,image:require('./assets/twine-color.jpg'),category:'خيوط وأشغال يدوية'},
 {id:3,name:'الخيوط الملونة اللامعة',price:2250,image:require('./assets/twine-shiny.jpg'),category:'خيوط وأشغال يدوية'},
];
const money=n=>`${n.toLocaleString('en-US')} د.ع`;

export default function App(){
 const [query,setQuery]=useState('');
 const [cart,setCart]=useState({});
 const [cartOpen,setCartOpen]=useState(false);
 const [name,setName]=useState('');
 const [phone,setPhone]=useState('');
 const [address,setAddress]=useState('');
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const total=PRODUCTS.reduce((s,p)=>s+p.price*(cart[p.id]||0),0);
 const visible=useMemo(()=>PRODUCTS.filter(p=>p.name.includes(query.trim())),[query]);
 const add=id=>setCart(c=>({...c,[id]:(c[id]||0)+1}));
 const change=(id,d)=>setCart(c=>{const n=(c[id]||0)+d;const x={...c};if(n<=0)delete x[id];else x[id]=n;return x;});
 const submit=()=>{
  if(!count)return Alert.alert('السلة فارغة','أضيفي منتجاً أولاً.');
  if(!name.trim()||!phone.trim()||!address.trim())return Alert.alert('بيانات ناقصة','أكملي الاسم ورقم الهاتف والعنوان.');
  Alert.alert('نجح الاختبار التجريبي','تم اختبار خطوات الطلب على هذا الجهاز. لم يُرسل الطلب للمكتبة بعد.');
  setCart({});setCartOpen(false);
 };
 return <SafeAreaView style={s.safe}>
  <ScrollView contentContainerStyle={s.page}>
   <View style={s.header}>
    <View style={s.brand}>
     <Image source={require('./assets/icon.jpg')} style={s.logo}/>
     <View><Text style={s.brandTitle}>مكتبة المقتدى</Text><Text style={s.subhead}>الديوانية · كتب وقرطاسية ومستلزمات</Text></View>
    </View>
    <View style={s.hero}><Text style={s.heroTitle}>كل احتياجاتك بمكان واحد ✨</Text><Text style={s.heroText}>تصفّح منتجاتنا وأضف احتياجاتك إلى السلة بسهولة.</Text></View>
   </View>
   <TextInput value={query} onChangeText={setQuery} placeholder="ابحث عن منتج..." placeholderTextColor="#8792a4" style={s.search}/>
   <View style={s.sectionRow}><Text style={s.sectionTitle}>منتجات المكتبة</Text><Text style={s.muted}>{visible.length} منتجات</Text></View>
   <View style={s.grid}>
    {visible.map(p=><View key={p.id} style={s.card}>
      <Image source={p.image} style={s.productImage} resizeMode="contain"/>
      <Text style={s.productName}>{p.name}</Text><Text style={s.price}>{money(p.price)}</Text>
      <Pressable style={s.add} onPress={()=>add(p.id)}><Text style={s.addText}>إضافة إلى السلة +</Text></Pressable>
    </View>)}
   </View>
   <View style={s.notice}><Text style={s.noticeText}>نسخة تجريبية: السلة والطلب للاختبار فقط. لا يوجد دفع أو إرسال طلبات حقيقية بعد.</Text></View>
   <Text style={s.footer}>مكتبة المقتدى © · النسخة التجريبية الأولى</Text>
  </ScrollView>
  <View style={s.bottom}>
   <View><Text style={s.bottomTitle}>سلة المشتريات · {count}</Text><Text style={s.muted}>المجموع: {money(total)}</Text></View>
   <Pressable style={s.checkout} onPress={()=>setCartOpen(true)}><Text style={s.checkoutText}>عرض السلة</Text></Pressable>
  </View>
  <Modal visible={cartOpen} animationType="slide" transparent onRequestClose={()=>setCartOpen(false)}>
   <View style={s.modalBg}><View style={s.sheet}>
    <Pressable onPress={()=>setCartOpen(false)} style={s.close}><Text>إغلاق ✕</Text></Pressable>
    <Text style={s.sheetTitle}>سلة المشتريات</Text>
    <ScrollView style={{maxHeight:230}}>
     {PRODUCTS.filter(p=>cart[p.id]).map(p=><View key={p.id} style={s.cartLine}>
      <View style={{flex:1}}><Text style={s.productName}>{p.name}</Text><Text style={s.muted}>{money(p.price)} للقطعة</Text></View>
      <View style={s.qty}><Pressable onPress={()=>change(p.id,-1)} style={s.qtyBtn}><Text>−</Text></Pressable><Text>{cart[p.id]}</Text><Pressable onPress={()=>change(p.id,1)} style={s.qtyBtn}><Text>+</Text></Pressable></View>
     </View>)}
     {!count&&<Text style={s.muted}>السلة فارغة حالياً.</Text>}
    </ScrollView>
    <View style={s.cartLine}><Text style={s.productName}>المجموع</Text><Text style={s.price}>{money(total)}</Text></View>
    <Text style={s.sheetTitle}>بيانات تجربة الطلب</Text>
    <TextInput style={s.field} value={name} onChangeText={setName} placeholder="اسم الزبون"/>
    <TextInput style={s.field} value={phone} onChangeText={setPhone} placeholder="رقم الهاتف" keyboardType="phone-pad"/>
    <TextInput style={s.field} value={address} onChangeText={setAddress} placeholder="العنوان داخل الديوانية"/>
    <Pressable style={s.submit} onPress={submit}><Text style={s.submitText}>تأكيد الطلب التجريبي</Text></Pressable>
    <Text style={s.disclaimer}>لن يُرسل الطلب فعلياً؛ نستخدمه لاختبار تجربة الشراء فقط.</Text>
   </View></View>
  </Modal>
 </SafeAreaView>;
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:'#f5f7fb'},page:{paddingBottom:100},
 header:{backgroundColor:'#174f91',padding:18,paddingBottom:22,borderBottomLeftRadius:25,borderBottomRightRadius:25},
 brand:{flexDirection:'row',alignItems:'center',gap:12},logo:{width:64,height:64,borderRadius:15,backgroundColor:'#fff',resizeMode:'contain'},
 brandTitle:{color:'#fff',fontSize:21,fontWeight:'bold'},subhead:{color:'#e4edfb',fontSize:12,marginTop:4},
 hero:{marginTop:18,padding:15,borderRadius:17,backgroundColor:'#ffffff20'},heroTitle:{color:'#fff',fontSize:19,fontWeight:'bold'},heroText:{color:'#e8f0ff',fontSize:13,marginTop:6},
 search:{backgroundColor:'#fff',margin:15,marginBottom:12,padding:13,borderRadius:13,textAlign:'right',borderWidth:1,borderColor:'#dce2ec',fontSize:14},
 sectionRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginHorizontal:15,marginBottom:12},sectionTitle:{fontSize:18,fontWeight:'bold',color:'#182235'},muted:{color:'#778397',fontSize:12},
 grid:{flexDirection:'row',flexWrap:'wrap',paddingHorizontal:9,gap:10},card:{backgroundColor:'#fff',borderWidth:1,borderColor:'#e7ebf2',borderRadius:16,padding:9,width:'47.8%'},productImage:{width:'100%',height:145,backgroundColor:'#f8f9fc',borderRadius:11},productName:{fontSize:14,fontWeight:'bold',color:'#182235',marginTop:9},price:{fontSize:16,fontWeight:'bold',color:'#174f91',marginTop:5},
 add:{backgroundColor:'#174f91',borderRadius:10,padding:11,alignItems:'center',marginTop:10},addText:{color:'#fff',fontSize:13,fontWeight:'bold'},
 notice:{margin:15,padding:12,backgroundColor:'#fff8dc',borderColor:'#f3df92',borderWidth:1,borderRadius:12},noticeText:{color:'#695315',fontSize:12,lineHeight:19,textAlign:'right'},footer:{textAlign:'center',color:'#8993a4',fontSize:11,margin:15},
 bottom:{position:'absolute',bottom:0,left:0,right:0,backgroundColor:'#fff',borderTopWidth:1,borderColor:'#e5e9f0',padding:12,paddingBottom:18,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},bottomTitle:{fontSize:14,fontWeight:'bold',color:'#182235'},checkout:{backgroundColor:'#ffd33d',paddingVertical:12,paddingHorizontal:20,borderRadius:12},checkoutText:{fontWeight:'bold',color:'#243047'},
 modalBg:{flex:1,backgroundColor:'#10182788',justifyContent:'flex-end'},sheet:{backgroundColor:'#fff',borderTopLeftRadius:22,borderTopRightRadius:22,padding:18,paddingBottom:28},close:{alignSelf:'flex-start',padding:8,backgroundColor:'#eef1f6',borderRadius:9},sheetTitle:{fontSize:18,fontWeight:'bold',color:'#182235',marginTop:12,marginBottom:10},cartLine:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingVertical:11,borderBottomWidth:1,borderColor:'#edf0f5'},qty:{flexDirection:'row',alignItems:'center',gap:10},qtyBtn:{width:28,height:28,borderRadius:8,backgroundColor:'#edf2f9',alignItems:'center',justifyContent:'center'},field:{borderWidth:1,borderColor:'#dce2ec',borderRadius:10,padding:12,marginBottom:9,textAlign:'right'},submit:{backgroundColor:'#174f91',padding:14,borderRadius:12,alignItems:'center',marginTop:5},submitText:{color:'#fff',fontWeight:'bold'},disclaimer:{fontSize:11,color:'#7b8492',marginTop:9,lineHeight:17}
});