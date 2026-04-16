export function enrichUser(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;
  descriptor.value = function(...args: any[]) {
    const user = args[0];
    user.role = 'user';
    user.createdAt = Date.now();
    return originalMethod.apply(this, args);
  };
}