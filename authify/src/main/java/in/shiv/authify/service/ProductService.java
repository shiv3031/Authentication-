package in.shiv.authify.service;

import in.shiv.authify.model.ProductEntity;

import java.util.List;

public interface ProductService {

    ProductEntity saveProduct(ProductEntity product);

    List<ProductEntity> getAllProducts();

    ProductEntity updateProduct(Long id, ProductEntity product);

    void deleteProduct(Long id);

    ProductEntity getProductById(Long id);
}
