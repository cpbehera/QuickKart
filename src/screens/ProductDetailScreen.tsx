import React, { useContext } from 'react';
import { useState } from 'react';
import { TextInput } from 'react-native';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { CartContext } from '../context/CartContext';
import { ToastAndroid } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

interface Review {
    id: string;
    user: string;
    rating: number;
    comment: string;
    date: string;
}

const reviews: Review[] = [
    {
        id: '1',
        user: 'Rahul S.',
        rating: 4.5,
        comment: 'Amazing product, totally worth it!',
        date: '12 Feb 2024',
    },
    {
        id: '2',
        user: 'Priya M.',
        rating: 4,
        comment: 'Good performance but battery could be better.',
        date: '02 Jan 2024',
    },
    {
        id: '3',
        user: 'Amit K.',
        rating: 5,
        comment: 'Best purchase I have made this year 🔥',
        date: '20 Dec 2023',
    },
];

const RatingStars = ({ rating = 4 }: { rating: number }) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    return (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {/* Full Stars */}
            {[...Array(fullStars)].map((_, i) => (
                <FontAwesome key={`full-${i}`} name="star" size={16} color="#FFC107" />
            ))}

            {/* Half Star */}
            {hasHalf && (
                <FontAwesome name="star-half-o" size={16} color="#FFC107" />
            )}

            {/* Empty Stars */}
            {[...Array(emptyStars)].map((_, i) => (
                <FontAwesome key={`empty-${i}`} name="star-o" size={16} color="#FFC107" />
            ))}

            <Text style={{ marginLeft: 6, fontSize: 13 }}>
                {rating.toFixed(1)}
            </Text>
        </View>
    );
};

const ProductDetailScreen = () => {
    const [userRating, setUserRating] = useState(0);
    const [comment, setComment] = useState('');
    const [reviewList, setReviewList] = useState(reviews);

    const navigation = useNavigation<any>();


    const route = useRoute<any>();
    const { product } = route.params;

    const { addToCart } = useContext(CartContext);

    const handleAddToCart = () => {
        addToCart(product);
        ToastAndroid.show(
            'Added to cart 🛒',
            ToastAndroid.SHORT
        );
    };

    const handleSubmitReview = () => {
        if (userRating === 0 || comment.trim() === '') {
            ToastAndroid.show('Please add rating & comment', ToastAndroid.SHORT);
            return;
        }

        const newReview = {
            id: Date.now().toString(),
            user: 'You',
            rating: userRating,
            comment: comment,
            date: new Date().toLocaleDateString(),
        };

        setReviewList(prev => [newReview, ...prev]);
        setUserRating(0);
        setComment('');

        ToastAndroid.show('Review submitted ⭐', ToastAndroid.SHORT);
    };

    const SelectableStars = ({
        rating,
        setRating,
    }: {
        rating: number;
        setRating: (value: number) => void;
    }) => {
        return (
            <View style={{ flexDirection: 'row', marginVertical: 8 }}>
                {[1, 2, 3, 4, 5].map(star => (
                    <TouchableOpacity key={star} onPress={() => setRating(star)}>
                        <FontAwesome
                            name={star <= rating ? 'star' : 'star-o'}
                            size={22}
                            color="#FFC107"
                            style={{ marginRight: 5 }}
                        />
                    </TouchableOpacity>
                ))}
            </View>
        );
    };

    return (
        <View style={{ flex: 1 }}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={{ paddingBottom: 100 }}
            >
                <Image source={{ uri: product.image }} style={styles.image} />

                <View style={styles.details}>
                    <Text style={styles.title}>{product.name}</Text>

                    <View style={styles.ratingRow}>
                        <RatingStars rating={product.rating ?? 4.3} />
                    </View>

                    <Text style={styles.price}>₹{product.price}</Text>

                    <Text style={styles.description}>
                        Premium quality product with amazing performance.
                    </Text>

                    {/* 🔥 Reviews Section */}
                    <View style={styles.reviewSection}>
                        <Text style={styles.reviewHeading}>
                            Ratings & Reviews
                        </Text>

                        {/* 🔥 Add Review Form */}
                        <View style={styles.addReviewCard}>
                            <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 10 }}>
                                Write a Review
                            </Text>

                            <SelectableStars rating={userRating} setRating={setUserRating} />

                            <TextInput
                                placeholder="Write your review..."
                                value={comment}
                                onChangeText={setComment}
                                style={styles.reviewInput}
                                multiline
                            />

                            <TouchableOpacity
                                style={styles.submitBtn}
                                onPress={handleSubmitReview}
                            >
                                <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                                    Submit Review
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {reviewList.map(review => (
                            <View key={review.id} style={styles.reviewCard}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <RatingStars rating={review.rating} />
                                </View>

                                <Text style={styles.reviewUser}>
                                    {review.user}
                                </Text>

                                <Text style={styles.reviewComment}>
                                    {review.comment}
                                </Text>

                                <Text style={styles.reviewDate}>
                                    {review.date}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* 🔥 Bottom Fixed Bar */}
            <View style={styles.bottomBar}>
                <TouchableOpacity
                    style={styles.addCartBtn}
                    onPress={handleAddToCart}
                >
                    <Text style={styles.bottomText}>Add to Cart</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.buyNowBtn}
                    onPress={() => {
                        addToCart(product);
                        ToastAndroid.show(
                            'Proceeding to checkout 🛍️',
                            ToastAndroid.SHORT
                        );
                    }}
                >
                    <Text style={styles.bottomText} onPress={() => {
                        addToCart(product);
                        navigation.navigate('Checkout');
                    }}>Buy Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f6f7',
    },
    image: {
        width: '100%',
        height: 300,
        resizeMode: 'contain',
        backgroundColor: '#fff',
    },
    details: {
        padding: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },

    ratingText: {
        marginLeft: 6,
        fontSize: 14,
        fontWeight: '600',
    },
    price: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2874f0',
        marginTop: 10,
    },
    description: {
        marginTop: 15,
        color: '#555',
    },
    addReviewCard: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        elevation: 2,
    },

    reviewInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        marginTop: 8,
        minHeight: 60,
        textAlignVertical: 'top',
    },

    submitBtn: {
        backgroundColor: '#2874f0',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    reviewSection: {
        marginTop: 30,
    },

    reviewHeading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },

    reviewCard: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        elevation: 2,
    },

    reviewUser: {
        fontWeight: 'bold',
        marginTop: 6,
    },

    reviewComment: {
        marginTop: 4,
        color: '#444',
    },

    reviewDate: {
        marginTop: 6,
        fontSize: 12,
        color: 'gray',
    },
    cartBtn: {
        marginTop: 20,
        backgroundColor: '#ff9f00',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    cartText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    bottomBar: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 65,
        backgroundColor: '#fff',
        elevation: 10,
    },

    addCartBtn: {
        flex: 1,
        backgroundColor: '#ff9f00',
        justifyContent: 'center',
        alignItems: 'center',
    },

    buyNowBtn: {
        flex: 1,
        backgroundColor: '#fb641b',
        justifyContent: 'center',
        alignItems: 'center',
    },

    bottomText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
