#include <stdio.h> 

// int step1(void);
// int step2(void);
 int step3(void);

int main(void){
    // step1();
    // step2();
    step3();
    return 0;

}

int step1(void){
    int a ,b;
    printf("1つ目の整数を入力してください: ");
    scanf("%d", &a);
    printf("2つ目の整数を入力してください: ");
    scanf("%d", &b);
    int sum = a + b;
    int sub = a - b;
    int mul = a * b;
    double div = (double)a / b;
    printf("Sum: %d\n", sum);
    printf("Sub: %d\n", sub);
    printf("Mul: %d\n", mul);
    printf("Div: %f\n", div);
    return 0;
}

int step2(void){
    double a;
    printf("身長を入力してください: ");
    scanf("%lf",&a);
    printf("身長: %.2fcmは%.2fmです。\n",a,a/100);
return 0;
}

int step3(void){
    int a, total = 1;
    printf("整数入力してください:");
    scanf("%d",&a);
    for(int i=1; i<=a; i++){
        total = total*i;

    }
printf("合計: %d\n", total);
return 0;
}

