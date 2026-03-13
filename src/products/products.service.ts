import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './product.schema';

@Injectable()
export class ProductsService {
    constructor(@InjectModel(Product.name) private productModel: Model<ProductDocument>) { }

    create(data: Partial<Product>) {
        const product = new this.productModel(data);
        return product.save();
    }

    findAll() {
        return this.productModel.find().exec();
    }

    findOne(id: string) {
        return this.productModel.findById(id).exec();
    }

    update(id: string, data: Partial<Product>) {
        return this.productModel.findByIdAndUpdate(id, data, { new: true }).exec();
    }

    remove(id: string) {
        return this.productModel.findByIdAndDelete(id).exec();
    }
}