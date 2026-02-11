import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useStore } from '../../store/useStore';
import { RESTAURANTS, MENU_ITEMS, GROCERY_ITEMS, FOOD_CATEGORIES } from '../../constants/mockData';
import { Restaurant, MenuItem } from '../../types';

const BROWSE_CATEGORIES = [
  'Burgers',
  'Pizza',
  'Sushi',
  'Chinese',
  'Indian',
  'Thai',
  'Mexican',
  'Pasta',
  'Sandwiches',
  'Chicken',
  'Shawarma',
  'Vegetarian',
  'Fast Food',
  'Convenience',
  'Grocery',
];

export default function SearchScreen({ navigation }: { navigation: any }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { addRecentSearch, recentSearches } = useStore();

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!trimmedQuery) return [];
    return FOOD_CATEGORIES.filter((cat) =>
      cat.name.toLowerCase().includes(trimmedQuery)
    );
  }, [trimmedQuery]);

  const filteredRestaurants = useMemo(() => {
    if (!trimmedQuery) return [];
    return RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(trimmedQuery) ||
        r.categories.some((c) => c.toLowerCase().includes(trimmedQuery))
    );
  }, [trimmedQuery]);

  const handleRestaurantPress = (restaurant: Restaurant) => {
    addRecentSearch(restaurant.name);
    navigation.navigate('RestaurantDetail', { restaurant });
  };

  const handleCategoryPress = (categoryName: string) => {
    addRecentSearch(categoryName);
    setSearchQuery(categoryName);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const renderSearchBar = () => (
    <View style={styles.searchBarContainer}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={COLORS.grayDark} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for restaurants, items..."
          placeholderTextColor={COLORS.grayDark}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={clearSearch} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="close-circle" size={20} color={COLORS.grayDark} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderBrowseCategories = () => (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Categories</Text>
      {BROWSE_CATEGORIES.map((category, index) => (
        <TouchableOpacity
          key={index}
          style={styles.categoryRow}
          onPress={() => handleCategoryPress(category)}
        >
          <Text style={styles.categoryText}>{category}</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderRecentSearches = () => {
    if (recentSearches.length === 0) return null;
    return (
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Recent Searches</Text>
        {recentSearches.map((search, index) => (
          <TouchableOpacity
            key={index}
            style={styles.categoryRow}
            onPress={() => setSearchQuery(search)}
          >
            <View style={styles.recentSearchRow}>
              <Ionicons name="time-outline" size={20} color={COLORS.grayDark} />
              <Text style={styles.categoryText}>{search}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderSearchResults = () => (
    <View style={styles.resultsContainer}>
      {/* Search in Items option */}
      <TouchableOpacity style={styles.searchInItemsRow}>
        <View style={styles.searchInItemsLeft}>
          <Ionicons name="search" size={20} color={COLORS.primary} />
          <Text style={styles.searchInItemsText}>
            Search "<Text style={styles.searchInItemsBold}>{searchQuery}</Text>" in Items
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
      </TouchableOpacity>

      {/* Matching Categories */}
      {filteredCategories.length > 0 && (
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Categories</Text>
          {filteredCategories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.categoryRow}
              onPress={() => handleCategoryPress(cat.name)}
            >
              <Text style={styles.categoryText}>{cat.name}</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.grayDark} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Places Near You */}
      {filteredRestaurants.length > 0 && (
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Places Near You</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {filteredRestaurants.map((restaurant) => (
            <TouchableOpacity
              key={restaurant.id}
              style={styles.restaurantRow}
              onPress={() => handleRestaurantPress(restaurant)}
            >
              <View style={styles.restaurantLogo}>
                <Image
                  source={{ uri: restaurant.image }}
                  style={styles.restaurantLogoImage}
                />
              </View>
              <View style={styles.restaurantInfo}>
                <View style={styles.restaurantNameRow}>
                  <Text style={styles.restaurantName} numberOfLines={1}>
                    {restaurant.name}
                  </Text>
                  {restaurant.isSponsored && (
                    <View style={styles.sponsoredBadge}>
                      <Text style={styles.sponsoredText}>Sponsored</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.restaurantMeta}>
                  {restaurant.deliveryTime} {' \u00B7 '} {restaurant.deliveryFee}
                </Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color={COLORS.rating} />
                  <Text style={styles.ratingText}>{restaurant.rating}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* No results */}
      {filteredCategories.length === 0 && filteredRestaurants.length === 0 && (
        <View style={styles.noResults}>
          <Ionicons name="search-outline" size={48} color={COLORS.grayDark} />
          <Text style={styles.noResultsText}>No results found for "{searchQuery}"</Text>
          <Text style={styles.noResultsSubtext}>
            Try searching for something else
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {renderSearchBar()}
      <FlatList
        data={[]}
        renderItem={null}
        ListHeaderComponent={
          trimmedQuery.length > 0
            ? renderSearchResults
            : () => (
                <>
                  {renderRecentSearches()}
                  {renderBrowseCategories()}
                </>
              )
        }
        keyExtractor={() => 'search-content'}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  listContent: {
    paddingBottom: SPACING.xxxl,
  },
  searchBarContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  sectionContainer: {
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  viewAllText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  categoryText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  recentSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  resultsContainer: {
    flex: 1,
  },
  searchInItemsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  searchInItemsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },
  searchInItemsText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.black,
  },
  searchInItemsBold: {
    fontWeight: '700',
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  restaurantLogo: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
    backgroundColor: COLORS.gray,
    marginRight: SPACING.md,
  },
  restaurantLogoImage: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.full,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  restaurantName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.black,
    flexShrink: 1,
  },
  sponsoredBadge: {
    backgroundColor: COLORS.gray,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  sponsoredText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.grayDark,
    fontWeight: '500',
  },
  restaurantMeta: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  ratingText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.grayText,
    fontWeight: '500',
  },
  noResults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    paddingHorizontal: SPACING.xxxl,
  },
  noResultsText: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '600',
    color: COLORS.black,
    marginTop: SPACING.lg,
    textAlign: 'center',
  },
  noResultsSubtext: {
    fontSize: FONTS.sizes.md,
    color: COLORS.grayText,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
});
