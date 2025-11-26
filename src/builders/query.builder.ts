export class QueryBuilder<T = any> {
  private filter: Record<string, any> = {};
  private sort: Record<string, 1 | -1> = {};
  private limitValue?: number;
  private skipValue?: number;

  static create<T = any>(): QueryBuilder<T> {
    return new QueryBuilder<T>();
  }

  where(field: string, value: any): this {
    this.filter[field] = value;
    return this;
  }

  whereIn(field: string, values: any[]): this {
    this.filter[field] = { $in: values };
    return this;
  }

  whereNot(field: string, value: any): this {
    this.filter[field] = { $ne: value };
    return this;
  }

  whereGreaterThan(field: string, value: any): this {
    this.filter[field] = { $gt: value };
    return this;
  }

  whereLessThan(field: string, value: any): this {
    this.filter[field] = { $lt: value };
    return this;
  }

  whereGreaterThanOrEqual(field: string, value: any): this {
    this.filter[field] = { $gte: value };
    return this;
  }

  whereLessThanOrEqual(field: string, value: any): this {
    this.filter[field] = { $lte: value };
    return this;
  }

  and(condition: Record<string, any>): this {
    this.filter = { ...this.filter, ...condition };
    return this;
  }

  sortBy(field: string, direction: 'asc' | 'desc' = 'asc'): this {
    this.sort[field] = direction === 'asc' ? 1 : -1;
    return this;
  }

  limit(count: number): this {
    this.limitValue = count;
    return this;
  }

  skip(count: number): this {
    this.skipValue = count;
    return this;
  }

  build(): {
    filter: Record<string, any>;
    sort?: Record<string, 1 | -1>;
    limit?: number;
    skip?: number;
  } {
    const result: any = { filter: this.filter };
    
    if (Object.keys(this.sort).length > 0) {
      result.sort = this.sort;
    }
    
    if (this.limitValue !== undefined) {
      result.limit = this.limitValue;
    }
    
    if (this.skipValue !== undefined) {
      result.skip = this.skipValue;
    }
    
    return result;
  }

  getFilter(): Record<string, any> {
    return this.filter;
  }
}

