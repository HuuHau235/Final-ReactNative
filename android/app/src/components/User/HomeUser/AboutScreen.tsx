import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';


const AboutScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
  <Text style={styles.title}>Giới thiệu về Cửa hàng TechStore</Text>

  <Text style={styles.text}>
    Cửa hàng thời trang TechStore tự hào là điểm đến dành cho những khách hàng yêu thích sự hiện đại,
    chất lượng và phong cách. Chúng tôi mang đến đa dạng các sản phẩm từ quần áo, giày dép,
    túi xách cho đến phụ kiện thời trang dành cho mọi đối tượng.
  </Text>

  <Text style={styles.text}>
    Với phương châm “Chất lượng tạo nên giá trị”, ABC luôn lựa chọn những sản phẩm có thiết kế
    đẹp, chất liệu bền và phù hợp xu hướng thời trang mới nhất. Chúng tôi cam kết mang lại trải
    nghiệm mua sắm thuận tiện, nhanh chóng và đáng tin cậy cho khách hàng.
  </Text>

  <Text style={styles.text}>
    Đội ngũ ABC luôn nỗ lực cải thiện dịch vụ mỗi ngày: tư vấn tận tâm, hỗ trợ nhanh chóng và đảm
    bảo mang đến sự hài lòng tối đa cho khách hàng.
  </Text>

  <Text style={styles.text}>
    Cảm ơn bạn đã tin tưởng và lựa chọn ABC. Chúc bạn có những trải nghiệm mua sắm thật tuyệt vời
    ngay trên ứng dụng của chúng tôi!
  </Text>
</ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 15,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#1F2937',
    marginBottom: 12,
    lineHeight: 22,
  },
});


export default AboutScreen;



